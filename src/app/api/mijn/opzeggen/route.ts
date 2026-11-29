import { NextRequest, NextResponse } from "next/server";
import createMollieClient from "@mollie/api-client";
import { Resend } from "resend";
import { leesSessieToken, SESSIE_COOKIE } from "@/lib/sessie";
import { zegOp, formatDatum, type AbonnementenApi } from "@/lib/opzeggen";
import { metadataSamenvoegen } from "@/lib/klanten";
import { klantBevestiging, meldingAanMij } from "@/lib/opzegMails";
import { stuurMail } from "@/lib/stuurMail";
import { zelfdeOorsprong } from "@/lib/oorsprong";

export const dynamic = "force-dynamic";

const TO_EMAIL = "lifegix.contact@gmail.com";

export async function POST(req: NextRequest) {
  if (!zelfdeOorsprong(req)) return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 403 });

  const sessie = leesSessieToken(req.cookies.get(SESSIE_COOKIE)?.value);
  if (!sessie) return NextResponse.json({ error: "Je bent niet ingelogd. Log opnieuw in." }, { status: 401 });
  const customerId = sessie.c;

  let opgezegd;
  let naam = "";
  let email = "";
  try {
    const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });
    const klant = await mollie.customers.get(customerId);
    naam = klant.name ?? "";
    email = klant.email ?? "";
    opgezegd = await zegOp(mollie.customerSubscriptions as unknown as AbonnementenApi, customerId);

    // Einddatum bewaren, zodat Mijn Lifegix de teller kan tonen (Mollie bewaart die niet).
    if (opgezegd.length > 0 && opgezegd[0].eindDatum) {
      try {
        await mollie.customers.update(customerId, {
          metadata: metadataSamenvoegen(klant.metadata, {
            opzegEind: opgezegd[0].eindDatum,
            opgezegdOp: new Date().toISOString().slice(0, 10),
          }) as never,
        });
      } catch (err) {
        console.error("Einddatum bewaren mislukt (opzegging zelf is gelukt):", err);
      }
    }
  } catch (err) {
    console.error("Opzeggen mislukt:", err);
    return NextResponse.json(
      { error: "Opzeggen is niet gelukt. Stuur een mail naar hanibal@lifegix.nl, dan regel ik het meteen." },
      { status: 500 }
    );
  }

  if (opgezegd.length === 0) return NextResponse.json({ ok: true, alOpgezegd: true });

  // Mails: een mislukte mail mag de opzegging zelf nooit ongedaan of mislukt laten lijken.
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const m = meldingAanMij(naam, email, customerId, opgezegd);
    await stuurMail(resend, { from: "Lifegix <hanibal@lifegix.nl>", to: TO_EMAIL, subject: m.subject, html: m.html });
  } catch (err) {
    console.error("Melding opzegging aan Lifegix mislukt:", err);
  }
  if (email) {
    try {
      const m = klantBevestiging(naam, opgezegd);
      await stuurMail(resend, { from: "Lifegix <hanibal@lifegix.nl>", to: email, replyTo: TO_EMAIL, subject: m.subject, html: m.html });
    } catch (err) {
      console.error("Bevestiging opzegging aan klant mislukt:", err);
    }
  }

  console.log(`Opzegging verwerkt voor ${customerId}: ${opgezegd.map((s) => s.id).join(", ")}`);
  return NextResponse.json({ ok: true, eindTekst: formatDatum(opgezegd[0].eindDatum) });
}
