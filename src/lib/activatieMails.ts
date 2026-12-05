import { esc } from "./opzegMails";
import { formatBedrag, formatDatum } from "./opzeggen";

// Mail die de klant krijgt zodra jij in /admin op "Activeer abonnement" klikt.
// Wordt alleen verstuurd door /api/admin/activate-subscription.

export function voornaamVan(naam: string | null | undefined): string {
  const eerste = (naam ?? "").trim().split(/\s+/)[0];
  return eerste || "daar";
}

export function abonnementGestartMail(
  naam: string | null | undefined,
  omschrijving: string,
  bedrag: string,
  startDatumIso: string
) {
  const pakket = omschrijving.trim() || "Maandelijks abonnement";
  const bedragTekst = formatBedrag(bedrag) || `€${bedrag}`;
  const datum = formatDatum(startDatumIso);
  return {
    subject: "Je abonnement bij Lifegix is gestart",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0a0a0f; color: #ededed; border-radius: 12px;">
        <h2 style="color: #a78bfa; margin-bottom: 8px;">Je abonnement is gestart</h2>
        <p style="color: #9ca3af;">Hoi ${esc(voornaamVan(naam))},</p>
        <p style="color: #9ca3af;">Je website is opgeleverd en je maandabonnement is nu actief.</p>
        <p style="color: #9ca3af;">
          Pakket: <strong style="color: #ededed;">${esc(pakket)}</strong><br>
          Bedrag: <strong style="color: #ededed;">${esc(bedragTekst)} per maand</strong><br>
          Eerste afschrijving: <strong style="color: #ededed;">${esc(datum)}</strong>, via automatische incasso van je rekening.
        </p>
        <p style="color: #9ca3af;">Opzeggen kan altijd zelf: ga naar lifegix.nl/inloggen, log in met dit e-mailadres en klik op &quot;Abonnement opzeggen&quot;.</p>
        <p style="color: #9ca3af;">Vragen? Antwoord gewoon op deze mail.</p>
        <p style="color: #9ca3af;">Groet,<br>Hanibal<br>Lifegix</p>
        <p style="margin-top: 24px; font-size: 12px; color: #4b5563;">Lifegix · Warnsveld · KvK 98120336 · Vrijgesteld van BTW (KOR)</p>
      </div>`,
  };
}
