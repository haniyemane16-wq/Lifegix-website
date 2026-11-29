import { NextRequest, NextResponse } from "next/server";
import createMollieClient from "@mollie/api-client";
import { Resend } from "resend";
import { verifyOpzegToken } from "@/lib/opzegToken";
import { zegOp, formatDatum, type AbonnementenApi } from "@/lib/opzeggen";
import { klantBevestiging, meldingAanMij } from "@/lib/opzegMails";

export const dynamic = "force-dynamic";

const TO_EMAIL = "lifegix.contact@gmail.com";

export async function POST(req: NextRequest) {
  let token = "";
  try {
    const body = (await req.json()) as { token?: unknown };
    token = typeof body.token === "string" ? body.token : "";
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }

  const payload = verifyOpzegToken(token);
  if (!payload) {
    return NextResponse.json({ error: "Deze link is ongeldig of verlopen." }, { status: 400 });
  }
  const customerId = payload.c;

  let opgezegd;
  let naam = "";
  let email = "";
  try {
    const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });
    const klant = await mollie.customers.get(customerId);
    naam = klant.name ?? "";
    email = klant.email ?? "";
    opgezegd = await zegOp(mollie.customerSubscriptions as unknown as AbonnementenApi, customerId);
  } catch (err) {
    console.error("Opzeggen mislukt:", err);
    return NextResponse.json(
      { error: "Opzeggen is niet gelukt. Stuur een mail naar hanibal@lifegix.nl, dan regel ik het meteen." },
      { status: 500 }
    );
  }

  if (opgezegd.length === 0) {
    return NextResponse.json({ ok: true, alOpgezegd: true });
  }

  // Mails: een mislukte mail mag de opzegging zelf nooit ongedaan of mislukt laten lijken.
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const m = meldingAanMij(naam, email, customerId, opgezegd);
    await resend.emails.send({ from: "Lifegix <hanibal@lifegix.nl>", to: TO_EMAIL, subject: m.subject, html: m.html });
  } catch (err) {
    console.error("Melding opzegging aan Lifegix mislukt:", err);
  }
  if (email) {
    try {
      const m = klantBevestiging(naam, opgezegd);
      await resend.emails.send({
        from: "Lifegix <hanibal@lifegix.nl>",
        to: email,
        replyTo: TO_EMAIL,
        subject: m.subject,
        html: m.html,
      });
    } catch (err) {
      console.error("Bevestiging opzegging aan klant mislukt:", err);
    }
  }

  console.log(`Opzegging verwerkt voor ${customerId}: ${opgezegd.map((s) => s.id).join(", ")}`);
  return NextResponse.json({ ok: true, eindTekst: formatDatum(opgezegd[0].eindDatum) });
}
