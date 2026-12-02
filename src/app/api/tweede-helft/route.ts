import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { stuurMail } from "@/lib/stuurMail";
import {
  ONTVANGER,
  controleerAanmelding,
  meldingHtml,
  onderwerp,
  teVeelAanvragen,
} from "@/lib/tweedeHelft";

export const dynamic = "force-dynamic";

// Aanmeldformulier van De Tweede Helft: stuurt de aanmelding direct door naar
// de organisatoren. Er wordt niets opgeslagen en de bezoeker krijgt zelf geen mail.
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }

  // Verborgen veld dat alleen bots invullen: doen alsof het gelukt is, niets versturen.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "onbekend";
  if (teVeelAanvragen(ip)) {
    return NextResponse.json(
      { error: "Je hebt al een paar keer iets verstuurd. Probeer het later opnieuw." },
      { status: 429 }
    );
  }

  const controle = controleerAanmelding(body);
  if (!controle.ok) {
    return NextResponse.json({ error: controle.fout }, { status: 400 });
  }
  const a = controle.aanmelding;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await stuurMail(resend, {
      from: "De Tweede Helft <hanibal@lifegix.nl>",
      to: ONTVANGER,
      replyTo: a.mail,
      subject: onderwerp(a),
      html: meldingHtml(a),
    });
  } catch (err) {
    console.error("Tweede Helft: aanmelding versturen mislukt", err);
    return NextResponse.json(
      { error: "Versturen is niet gelukt. Probeer het later opnieuw." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
