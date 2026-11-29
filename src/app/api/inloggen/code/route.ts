import { NextRequest, NextResponse, after } from "next/server";
import createMollieClient from "@mollie/api-client";
import { Resend } from "resend";
import { maakInlogCode, normaliseerEmail, toonCode } from "@/lib/inlogCode";
import { zoekKlantOpEmail, isEmail, type KlantenApi } from "@/lib/klanten";
import { inlogCodeMail } from "@/lib/opzegMails";
import { stuurMail } from "@/lib/stuurMail";
import { zelfdeOorsprong } from "@/lib/oorsprong";

export const dynamic = "force-dynamic";

// Antwoordt ALTIJD hetzelfde, ook als het adres niet bekend is, zodat niemand
// kan nagaan wie klant is. Het opzoeken en mailen gebeurt pas na het antwoord,
// zodat ook de reactietijd niets verraadt.
export async function POST(req: NextRequest) {
  if (!zelfdeOorsprong(req)) return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 403 });

  let email = "";
  try {
    const body = (await req.json()) as { email?: unknown };
    email = typeof body.email === "string" ? normaliseerEmail(body.email) : "";
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }
  if (!isEmail(email)) {
    return NextResponse.json({ error: "Vul een geldig e-mailadres in." }, { status: 400 });
  }

  after(async () => {
    try {
      const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });
      const klant = await zoekKlantOpEmail(mollie.customers as unknown as KlantenApi, email);
      if (!klant?.email) return;
      const mail = inlogCodeMail(klant.name ?? "", toonCode(maakInlogCode(klant.email)));
      const resend = new Resend(process.env.RESEND_API_KEY);
      await stuurMail(resend, {
        from: "Lifegix <hanibal@lifegix.nl>",
        to: klant.email,
        subject: mail.subject,
        html: mail.html,
      });
    } catch (err) {
      console.error("Inlogcode versturen mislukt:", err);
    }
  });

  return NextResponse.json({ ok: true });
}
