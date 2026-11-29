import { createHmac, timingSafeEqual } from "crypto";

// Ondertekende opzeglink voor klanten. De link bevat alleen het Mollie-klant-ID
// en een verloopdatum. Niemand kan zo'n link namaken zonder het geheim.
//
// Vereiste env var: INTAKE_TOKEN_SECRET (dezelfde als voor de intake-tokens).
// Het geheim wordt pas bij gebruik gelezen (niet bij het importeren), zodat een
// ontbrekende variabele alleen de opzegfunctie raakt en niet de hele build.
// De handtekening krijgt een eigen voorvoegsel ("opzeg."), zodat een intake-token
// nooit als opzegtoken geaccepteerd wordt (en andersom).

const GELDIGHEID_SECONDEN = 3 * 365 * 24 * 3600; // 3 jaar: de link staat in de bevestigingsmail

export interface OpzegPayload {
  c: string; // Mollie customerId
  exp: number;
}

function secret(): string {
  const s = process.env.INTAKE_TOKEN_SECRET;
  if (s) return s;
  if (process.env.NODE_ENV === "production") {
    throw new Error("INTAKE_TOKEN_SECRET ontbreekt in productie");
  }
  return "dev-secret-lifegix-change-in-production";
}

function sign(encoded: string): string {
  return createHmac("sha256", secret()).update(`opzeg.${encoded}`).digest("base64url");
}

export function createOpzegToken(customerId: string, nu: number = Date.now()): string {
  const payload: OpzegPayload = {
    c: customerId,
    exp: Math.floor(nu / 1000) + GELDIGHEID_SECONDEN,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${encoded}.${sign(encoded)}`;
}

export function verifyOpzegToken(token: string, nu: number = Date.now()): OpzegPayload | null {
  try {
    const dot = token.lastIndexOf(".");
    if (dot === -1) return null;
    const encoded = token.slice(0, dot);
    const sig = token.slice(dot + 1);
    const verwacht = sign(encoded);
    const a = Buffer.from(sig);
    const b = Buffer.from(verwacht);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as OpzegPayload;
    if (typeof payload.c !== "string" || !payload.c.startsWith("cst_")) return null;
    if (typeof payload.exp !== "number" || payload.exp < Math.floor(nu / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}
