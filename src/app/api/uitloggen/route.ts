import { NextRequest, NextResponse } from "next/server";
import { SESSIE_COOKIE } from "@/lib/sessie";
import { zelfdeOorsprong } from "@/lib/oorsprong";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!zelfdeOorsprong(req)) return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 403 });
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSIE_COOKIE);
  return res;
}
