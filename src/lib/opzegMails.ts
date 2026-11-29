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
