import { NextRequest, NextResponse } from "next/server";
import createMollieClient from "@mollie/api-client";
import { Resend } from "resend";
import { isValidAdminKey } from "@/lib/adminAuth";
import { abonnementGestartMail } from "@/lib/activatieMails";
import { zetKlantLive } from "@/lib/klantLive";
import { stuurMail } from "@/lib/stuurMail";

export const dynamic = "force-dynamic";

const TO_EMAIL = "lifegix.contact@gmail.com";

export async function POST(req: NextRequest) {
  if (!isValidAdminKey(req.headers.get("x-admin-key"))) {
    return NextResponse.json({ error: "Geen toegang" }, { status: 401 });
  }

  const { customerId, bedrag, beschrijving } = await req.json();

  if (!customerId || !bedrag) {
    return NextResponse.json({ error: "customerId en bedrag zijn verplicht" }, { status: 400 });
  }

  const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });

  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() + 1);

  const subscription = await mollie.customerSubscriptions.create({
    customerId,
    amount: { currency: "EUR", value: parseFloat(bedrag).toFixed(2) },
    interval: "1 month",
    startDate: startDate.toISOString().split("T")[0],
    description: beschrijving || "Maandelijks abonnement — LifeGix",
    webhookUrl: "https://lifegix.nl/api/subscription/webhook",
  });

  const startDatum = startDate.toISOString().split("T")[0];

  // Vanaf hier is het abonnement aangemaakt. Mail en Notion mogen falen zonder dat het abonnement mislukt.
  let klantEmail: string | null = null;
  let klantNaam: string | null = null;
  try {
    const klant = await mollie.customers.get(customerId);
    klantEmail = klant.email ?? null;
    klantNaam = klant.name ?? null;
  } catch (err) {
    console.error("Mollie-klant ophalen mislukt na activeren abonnement:", err);
  }

  let mailVerstuurd = false;
  if (klantEmail && process.env.RESEND_API_KEY) {
    try {
      const m = abonnementGestartMail(klantNaam, beschrijving || "", String(bedrag), startDatum);
      const resend = new Resend(process.env.RESEND_API_KEY);
      await stuurMail(resend, { from: "Lifegix <hanibal@lifegix.nl>", to: klantEmail, replyTo: TO_EMAIL, subject: m.subject, html: m.html });
      mailVerstuurd = true;
    } catch (err) {
      console.error("Bevestigingsmail abonnement gestart mislukt:", err);
    }
  }

  const notionBijgewerkt = klantEmail ? await zetKlantLive(klantEmail, parseFloat(bedrag)) : false;

  return NextResponse.json({
    ok: true,
    subscriptionId: subscription.id,
    startDate: startDatum,
    klantEmail,
    mailVerstuurd,
    notionBijgewerkt,
  });
}
