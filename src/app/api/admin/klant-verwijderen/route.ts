import { NextRequest, NextResponse } from "next/server";
import { isValidAdminKey } from "@/lib/adminAuth";
import { normaliseerEmail } from "@/lib/inlogCode";
import { isEmail } from "@/lib/klanten";
import { zoekKlant, verwijderKlant } from "@/lib/klantVerwijderen";
import { echtePoorten } from "@/lib/klantVerwijderenKoppelingen";

export const dynamic = "force-dynamic";

// POST { email }                       -> laat zien wat er gevonden wordt (verwijdert niets)
// POST { email, bevestiging: email }   -> verwijdert alles wat gevonden wordt
// Alleen met een geldige admin-sleutel in de header x-admin-key.
export async function POST(req: NextRequest) {
  if (!isValidAdminKey(req.headers.get("x-admin-key"))) {
    return NextResponse.json({ error: "Geen toegang" }, { status: 401 });
  }

  let body: { email?: string; bevestiging?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek" }, { status: 400 });
  }
  const email = (body.email ?? "").trim();
  if (!isEmail(email)) return NextResponse.json({ error: "Vul een geldig e-mailadres in" }, { status: 400 });

  const poorten = echtePoorten();
  try {
    if (!body.bevestiging) {
      return NextResponse.json({ gevonden: await zoekKlant(poorten, email) });
    }
    // Verwijderen mag alleen als het adres nog eens exact is overgetypt.
    if (normaliseerEmail(body.bevestiging) !== normaliseerEmail(email)) {
      return NextResponse.json({ error: "Het bevestigde adres komt niet overeen" }, { status: 400 });
    }
    return NextResponse.json({ resultaat: await verwijderKlant(poorten, email) });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Er ging iets mis" }, { status: 500 });
  }
}
