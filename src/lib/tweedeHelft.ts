// De Tweede Helft: aanmeldformulier van de inzamelactie (schoolopdracht).
// Dit bestand controleert wat een bezoeker invult en bouwt de melding die
// naar de organisatoren gaat. Het versturen zelf gebeurt in de API-route.
import { escapeHtml } from "@/lib/bestelMails";

/** Hier komen de aanmeldingen binnen (HAN-adres van Hanibal). */
export const ONTVANGER = "h.yemane@student.han.nl";

export const WAT_OPTIES = ["Voetbalschoenen", "Trainingskleding"] as const;
export const HOE_OPTIES = [
  "Ik breng het zelf naar de club",
  "Jullie halen het bij mij op",
] as const;

export type Aanmelding = {
  naam: string;
  mail: string;
  wat: string[];
  maat: string;
  hoe: string;
};

export type Controle =
  | { ok: true; aanmelding: Aanmelding }
  | { ok: false; fout: string };

const MAIL_PATROON = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function tekst(waarde: unknown, max: number): string {
  if (typeof waarde !== "string") return "";
  // Regeleinden en onzichtbare tekens eruit: dit komt in een onderwerp en in HTML.
  return waarde.replace(/[\u0000-\u001F\u007F​-‍⁠﻿]/g, " ").trim().slice(0, max);
}

/** Controleert het ruwe formulier. Geeft een Nederlandse foutmelding terug als iets niet klopt. */
export function controleerAanmelding(invoer: unknown): Controle {
  if (typeof invoer !== "object" || invoer === null) {
    return { ok: false, fout: "Ongeldig verzoek." };
  }
  const i = invoer as Record<string, unknown>;

  const naam = tekst(i.naam, 100);
  const mail = tekst(i.mail, 150);
  const maat = tekst(i.maat, 100);
  const hoe = tekst(i.hoe, 100);
  const wat = Array.isArray(i.wat)
    ? i.wat.map((x) => tekst(x, 50)).filter((x) => (WAT_OPTIES as readonly string[]).includes(x))
    : [];

  if (!naam) return { ok: false, fout: "Vul je naam in." };
  if (!MAIL_PATROON.test(mail)) return { ok: false, fout: "Vul een geldig e-mailadres in." };
  if (wat.length === 0) return { ok: false, fout: "Kies wat je hebt: schoenen, kleding of allebei." };
  if (!(HOE_OPTIES as readonly string[]).includes(hoe)) {
    return { ok: false, fout: "Kies of je het brengt of laat ophalen." };
  }
  return { ok: true, aanmelding: { naam, mail, wat: [...new Set(wat)], maat, hoe } };
}

export function onderwerp(a: Aanmelding): string {
  return `Nieuwe aanmelding De Tweede Helft: ${a.naam}`;
}

/** De melding aan de organisatoren. Alles wat de bezoeker invulde wordt ge-escaped. */
export function meldingHtml(a: Aanmelding): string {
  const rij = (label: string, waarde: string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#566179;vertical-align:top;">${label}</td><td style="padding:6px 0;font-weight:bold;">${waarde}</td></tr>`;
  return `
<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#1b2433;">
  <h2 style="color:#0B1F5C;margin:0 0 16px 0;">Nieuwe aanmelding voor De Tweede Helft</h2>
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="font-size:15px;">
    ${rij("Naam", escapeHtml(a.naam))}
    ${rij("E-mail", `<a href="mailto:${escapeHtml(a.mail)}" style="color:#0077B6;">${escapeHtml(a.mail)}</a>`)}
    ${rij("Heeft", escapeHtml(a.wat.join(" en ")))}
    ${rij("Maat", escapeHtml(a.maat || "niet ingevuld"))}
    ${rij("Aanleveren", escapeHtml(a.hoe))}
  </table>
  <p style="margin:20px 0 0 0;font-size:14px;color:#566179;">Antwoord op deze mail om met deze persoon af te spreken hoe en wanneer het wordt ingeleverd. Het antwoord gaat rechtstreeks naar ${escapeHtml(a.mail)}.</p>
</div>`;
}

/** Zeer eenvoudige begrenzing per IP-adres (per server-instantie, dus een stevige rem maar geen garantie). */
const LIJST = new Map<string, number[]>();
export function teVeelAanvragen(ip: string, nu: number = Date.now(), max = 5, venster = 60 * 60 * 1000): boolean {
  const recent = (LIJST.get(ip) ?? []).filter((t) => nu - t < venster);
  if (recent.length >= max) {
    LIJST.set(ip, recent);
    return true;
  }
  recent.push(nu);
  LIJST.set(ip, recent);
  return false;
}
