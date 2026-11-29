import { hmac, gelijk } from "./geheim";

// Inlogcode per e-mail. Er wordt niets opgeslagen: de code wordt uit het
// e-mailadres en een tijdvenster van 10 minuten afgeleid met het geheim.
// Een code is dus 10 tot 20 minuten geldig (huidig + vorig venster).
//
// Omdat er niet geteld kan worden hoeveel pogingen iemand doet, is de code
// lang: 8 tekens uit 32 mogelijkheden = 2^40 combinaties. Raden is zo niet
// haalbaar, ook niet bij duizenden pogingen per minuut.

const VENSTER_MS = 10 * 60 * 1000;
// Geen 0, O, 1, I: die worden bij overtypen verward.
const ALFABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function normaliseerEmail(email: string): string {
  return email.trim().toLowerCase();
}

function codeVoorVenster(email: string, venster: number): string {
  const digest = hmac("inlogcode", `${normaliseerEmail(email)}|${venster}`);
  let code = "";
  for (let i = 0; i < 8; i++) code += ALFABET[digest[i] % 32]; // 256 / 32: geen scheefgroei
  return code;
}

export function maakInlogCode(email: string, nu: number = Date.now()): string {
  return codeVoorVenster(email, Math.floor(nu / VENSTER_MS));
}

/** Toont de code als "ABCD-EFGH". */
export function toonCode(code: string): string {
  return `${code.slice(0, 4)}-${code.slice(4)}`;
}

export function controleerInlogCode(email: string, ingevoerd: string, nu: number = Date.now()): boolean {
  const schoon = ingevoerd.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (schoon.length !== 8) return false;
  const venster = Math.floor(nu / VENSTER_MS);
  // Beide vensters altijd controleren (geen vroege terugkeer), voor gelijke rekentijd.
  const huidig = gelijk(schoon, codeVoorVenster(email, venster));
  const vorig = gelijk(schoon, codeVoorVenster(email, venster - 1));
  return huidig || vorig;
}
