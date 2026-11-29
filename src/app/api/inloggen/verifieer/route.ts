import { NextRequest, NextResponse } from "next/server";
import createMollieClient from "@mollie/api-client";
import { controleerInlogCode, normaliseerEmail } from "@/lib/inlogCode";
import { zoekKlantOpEmail, isEmail, type KlantenApi } from "@/lib/klanten";
import { maakSessieToken, SESSIE_COOKIE, sessieCookieOpties } from "@/lib/sessie";
import { zelfdeOorsprong } from "@/lib/oorsprong";

export const dynamic = "force-dynamic";

const FOUT = "Deze code klopt niet of is verlopen. Vraag een nieuwe code aan.";

export async function POST(req: NextRequest) {
  if (!zelfdeOorsprong(req)) return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 403 });

  let email = "";
  let code = "";
  try {
    const body = (await req.json()) as { email?: unknown; code?: unknown };
    email = typeof body.email === "string" ? normaliseerEmail(body.email) : "";
    code = typeof body.code === "string" ? body.code : "";
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }
  if (!isEmail(email) || !controleerInlogCode(email, code)) {
    return NextResponse.json({ error: FOUT }, { status: 401 });
  }

  try {
    const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });
    const klant = await zoekKlantOpEmail(mollie.customers as unknown as KlantenApi, email);
    if (!klant) return NextResponse.json({ error: FOUT }, { status: 401 });

    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSIE_COOKIE, maakSessieToken(klant.id), sessieCookieOpties);
    return res;
  } catch (err) {
    console.error("Inloggen mislukt:", err);
    return NextResponse.json({ error: "Inloggen is nu niet mogelijk. Probeer het later nog eens." }, { status: 500 });
  }
}
