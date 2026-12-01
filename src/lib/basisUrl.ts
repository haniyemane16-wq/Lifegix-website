// Maakt de basis-URL uit de omgevingsvariabele NEXT_PUBLIC_BASE_URL schoon.
// Een plakfout in Vercel kan er een onzichtbaar teken (bijv. U+FEFF) voor zetten.
// De links in mails zijn dan ongeldig en niet aan te klikken.

const STANDAARD = "https://lifegix.nl";

export function schoneBasisUrl(ruw: string | null | undefined, standaard: string = STANDAARD): string {
  const schoon = (ruw ?? "")
    .replace(/[​-‍⁠﻿]/g, "")
    .trim()
    .replace(/\/+$/, "");
  return /^https?:\/\/[^\s/]+/i.test(schoon) ? schoon : standaard;
}

export const BASIS_URL = schoneBasisUrl(process.env.NEXT_PUBLIC_BASE_URL);
