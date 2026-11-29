import { NextRequest, NextResponse } from "next/server";
import createMollieClient from "@mollie/api-client";
import { Resend } from "resend";
import { leesSessieToken, SESSIE_COOKIE } from "@/lib/sessie";
import { aanvraagMelding, AANVRAAG_SOORTEN, type AanvraagSoort } from "@/lib/opzegMails";
import { stuurMail } from "@/lib/stuurMail";
import { zelfdeOorsprong } from "@/lib/oorsprong";

export const dynamic = "force-dynamic";

const TO_EMAIL = "lifegix.contact@gmail.com";
const MAX_TEKENS = 2000;

export async function POST(req: NextRequest) {
  if (!zelfdeOorsprong(req)) return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 403 });

  const sessie = leesSessieToken(req.cookies.get(SESSIE_COOKIE)?.value);
  if (!sessie) return NextResponse.json({ error: "Je bent niet ingelogd. Log opnieuw in." }, { status: 401 });

  let soort = "";
  let bericht = "";
  try {
    const body = (await req.json()) as { soort?: unknown; bericht?: unknown };
    soort = typeof body.soort === "string" ? body.soort : "";
    bericht = typeof body.bericht === "string" ? body.bericht.trim().slice(0, MAX_TEKENS) : "";
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }
  if (!(soort in AANVRAAG_SOORTEN)) return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  if (soort === "aanpassing" && bericht.length < 3) {
    return NextResponse.json({ error: "Beschrijf kort wat je aangepast wilt hebben." }, { status: 400 });
  }

  try {
    const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });
    const klant = await mollie.customers.get(sessie.c);
    const m = aanvraagMelding(klant.name ?? "Klant", klant.email ?? "", soort as AanvraagSoort, bericht);
    const resend = new Resend(process.env.RESEND_API_KEY);
    await stuurMail(resend, {
      from: "Lifegix <hanibal@lifegix.nl>",
      to: TO_EMAIL,
      ...(klant.email ? { replyTo: klant.email } : {}),
      subject: m.subject,
      html: m.html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Aanvraag versturen mislukt:", err);
    return NextResponse.json({ error: "Versturen is niet gelukt. Mail naar hanibal@lifegix.nl." }, { status: 500 });
  }
}
