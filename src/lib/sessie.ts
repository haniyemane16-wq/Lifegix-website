import { hmacBase64Url, gelijk } from "./geheim";

// Sessie na het inloggen: een ondertekend cookie met alleen het Mollie-klant-ID
// en een verloopdatum. Er staat geen wachtwoord of andere gevoelige data in.

export const SESSIE_COOKIE = "lg_sessie";
export const SESSIE_SECONDEN = 14 * 24 * 3600; // 14 dagen

export interface SessiePayload {
  c: string; // Mollie customerId
  exp: number;
}

export function maakSessieToken(customerId: string, nu: number = Date.now()): string {
  const payload: SessiePayload = { c: customerId, exp: Math.floor(nu / 1000) + SESSIE_SECONDEN };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${encoded}.${hmacBase64Url("sessie", encoded)}`;
}

export function leesSessieToken(token: string | undefined | null, nu: number = Date.now()): SessiePayload | null {
  if (!token) return null;
  try {
    const dot = token.lastIndexOf(".");
    if (dot === -1) return null;
    const encoded = token.slice(0, dot);
    if (!gelijk(token.slice(dot + 1), hmacBase64Url("sessie", encoded))) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as SessiePayload;
    if (typeof payload.c !== "string" || !payload.c.startsWith("cst_")) return null;
    if (typeof payload.exp !== "number" || payload.exp < Math.floor(nu / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export const sessieCookieOpties = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSIE_SECONDEN,
};
