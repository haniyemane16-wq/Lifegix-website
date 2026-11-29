import { formatBedrag, formatDatum, type LopendAbonnement } from "./opzeggen";

// Teksten van de twee mails die na een opzegging verstuurd worden.
// De mails worden alleen verstuurd door /api/opzeggen, nadat een klant zelf
// op de bevestigingsknop heeft gedrukt.

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function klantBevestiging(naam: string, abonnementen: LopendAbonnement[]) {
  const eind = formatDatum(abonnementen[0]?.eindDatum ?? null);
  return {
    subject: "Je abonnement bij Lifegix is opgezegd",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0a0a0f; color: #ededed; border-radius: 12px;">
        <h2 style="color: #a78bfa; margin-bottom: 8px;">Je abonnement is opgezegd</h2>
        <p style="color: #9ca3af;">Hoi ${esc(naam)},</p>
        <p style="color: #9ca3af;">Ik heb je opzegging ontvangen. Er worden geen maandbedragen meer afgeschreven na <strong style="color: #ededed;">${esc(eind)}</strong>.</p>
        <p style="color: #9ca3af;">Tot die datum blijft je website online en kun je nog gewoon aanpassingen aan me vragen. Daarna stopt de hosting, tenzij je de website elders onderbrengt. Wil je de bronbestanden van je website? Stuur me dan een mail, dan krijg je die.</p>
        <p style="color: #9ca3af;">Heb je per ongeluk opgezegd, of bedenk je je? Reageer dan op deze mail, dan regelen we het.</p>
        <p style="color: #9ca3af;">Bedankt voor je vertrouwen. Het ga je goed.</p>
        <p style="margin-top: 24px; font-size: 12px; color: #4b5563;">Lifegix · Warnsveld · KvK 98120336 · Vrijgesteld van BTW (KOR)</p>
      </div>`,
  };
}

export function meldingAanMij(naam: string, email: string, customerId: string, abonnementen: LopendAbonnement[]) {
  const eind = formatDatum(abonnementen[0]?.eindDatum ?? null);
  const regels = abonnementen
    .map((s) => `<li>${esc(s.omschrijving)}${s.bedragPerMaand ? ` (${esc(formatBedrag(s.bedragPerMaand))} per maand)` : ""}</li>`)
    .join("");
  return {
    subject: `Opzegging: ${naam}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 16px;">
        <h2 style="margin-bottom: 8px;">Een klant heeft zelf opgezegd</h2>
        <p><strong>${esc(naam)}</strong> (${esc(email)})<br>Mollie-klant: ${esc(customerId)}</p>
        <ul>${regels}</ul>
        <p>Betaald tot en met: <strong>${esc(eind)}</strong></p>
        <p><strong>Wat jij nog moet doen:</strong> zet de website van deze klant op ${esc(eind)} offline (of stuur de bronbestanden als hij erom vraagt). Het abonnement bij Mollie is al geannuleerd.</p>
      </div>`,
  };
}

export function inlogCodeMail(naam: string, code: string) {
  return {
    subject: "Je inlogcode voor Lifegix",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0a0a0f; color: #ededed; border-radius: 12px;">
        <h2 style="color: #a78bfa; margin-bottom: 8px;">Je inlogcode</h2>
        <p style="color: #9ca3af;">Hoi ${esc(naam || "daar")},</p>
        <p style="color: #9ca3af;">Gebruik deze code om in te loggen op lifegix.nl:</p>
        <p style="font-size: 28px; letter-spacing: 4px; font-weight: 700; color: #ededed; background: #1a1a2e; border-radius: 8px; padding: 16px; text-align: center;">${esc(code)}</p>
        <p style="color: #9ca3af;">De code is ongeveer 10 minuten geldig. Heb je niet geprobeerd in te loggen? Dan kun je deze mail negeren. Er gebeurt niets zonder de code.</p>
        <p style="margin-top: 24px; font-size: 12px; color: #4b5563;">Lifegix · Warnsveld · KvK 98120336 · Vrijgesteld van BTW (KOR)</p>
      </div>`,
  };
}

export const AANVRAAG_SOORTEN = {
  aanpassing: "Aanpassing aan mijn website",
  bronbestanden: "Bronbestanden van mijn website",
  blijven: "Ik wil toch blijven (opzegging ongedaan maken)",
} as const;
export type AanvraagSoort = keyof typeof AANVRAAG_SOORTEN;

export function aanvraagMelding(naam: string, email: string, soort: AanvraagSoort, bericht: string) {
  return {
    subject: `Aanvraag van ${naam}: ${AANVRAAG_SOORTEN[soort]}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 16px;">
        <h2 style="margin-bottom: 8px;">${esc(AANVRAAG_SOORTEN[soort])}</h2>
        <p><strong>${esc(naam)}</strong> (${esc(email)}) vraagt via Mijn Lifegix:</p>
        <p style="white-space: pre-wrap; background: #f3f4f6; padding: 12px; border-radius: 8px;">${esc(bericht || "(geen toelichting)")}</p>
        <p>Antwoorden kan direct op deze mail, die gaat naar de klant.</p>
      </div>`,
  };
}
