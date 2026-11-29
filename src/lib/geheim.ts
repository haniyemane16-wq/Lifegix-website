import { createHmac, timingSafeEqual } from "crypto";

// Gedeeld geheim voor alles wat Lifegix ondertekent (inlogcodes en sessies).
// Vereiste env var: INTAKE_TOKEN_SECRET (dezelfde als voor de intake-tokens).
// Het geheim wordt pas bij gebruik gelezen (niet bij het importeren), zodat een
// ontbrekende variabele alleen de klantenomgeving raakt en niet de hele build.
// Elke toepassing gebruikt een eigen voorvoegsel, zodat een handtekening voor
// het ene doel nooit voor een ander doel geldig is.

function secret(): string {
  const s = process.env.INTAKE_TOKEN_SECRET;
  if (s) return s;
  if (process.env.NODE_ENV === "production") {
    throw new Error("INTAKE_TOKEN_SECRET ontbreekt in productie");
  }
  return "dev-secret-lifegix-change-in-production";
}

export function hmac(voorvoegsel: string, data: string): Buffer {
  return createHmac("sha256", secret()).update(`${voorvoegsel}|${data}`).digest();
}

export function hmacBase64Url(voorvoegsel: string, data: string): string {
  return hmac(voorvoegsel, data).toString("base64url");
}

export function gelijk(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
