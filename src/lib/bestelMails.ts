// Teksten en opmaak van de mails die na een betaling verstuurd worden:
// de bevestiging aan de klant en de melding aan Hanibal.
// Alles wat een klant invult wordt ge-escaped, bedragen staan in Nederlandse
// notatie (komma), en de knop is opgebouwd uit een tabel zodat hij ook in
// Outlook als knop wordt getoond.

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** 50 of "50.00" wordt "€50,00". Een onleesbaar bedrag geeft een lege tekst terug. */
export function bedragNL(waarde: number | string): string {
  const n = typeof waarde === "number" ? waarde : Number(waarde);
  if (!Number.isFinite(n)) return "";
  return `€${n.toFixed(2).replace(".", ",")}`;
}

const PAARS = "#7c3aed";
const LICHT_PAARS = "#a78bfa";

/** Knop die ook in Outlook (Word-engine) een gekleurde knop blijft. */
export function knopHtml(url: string, tekst: string): string {
  return `
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="margin: 0 auto 24px auto;">
            <tr>
              <td align="center" bgcolor="${PAARS}" style="background: ${PAARS}; border-radius: 10px; padding: 14px 32px;">
                <a href="${escapeHtml(url)}" target="_blank" style="font-family: sans-serif; font-size: 15px; font-weight: 700; color: #ffffff; text-decoration: none; display: inline-block;"><span style="color: #ffffff;">${escapeHtml(tekst)}</span></a>
              </td>
            </tr>
          </table>`;
}

/** Link met een kleur die goed leesbaar is op de donkere achtergrond, ook als het mailprogramma de standaardkleur forceert. */
export function linkHtml(url: string, tekst: string): string {
  return `<a href="${escapeHtml(url)}" style="color: ${LICHT_PAARS}; text-decoration: underline;"><span style="color: ${LICHT_PAARS};">${escapeHtml(tekst)}</span></a>`;
}

export interface BestelGegevens {
  naam: string;
  email: string;
  bedrijf?: string;
  telefoon?: string;
  /** Omschrijving van het pakket, zoals "Website Starter + FAQ Chatbot". */
  beschrijving: string;
  /** Pakketnaam voor de onboarding-link. */
  weergavePakket: string;
  /** Maandbedrag in euro, 0 als er geen abonnement is. */
  maandelijks: number;
  /** Eenmalig betaald bedrag zoals Mollie het teruggeeft, bijv. "0.01". */
  betaald: string;
  referral?: string;
  mollieKlantId?: string;
}

export function bevestigingKlant(g: BestelGegevens, baseUrl: string, mailAdres: string) {
  const onboardingUrl =
    `${baseUrl}/onboarding?naam=${encodeURIComponent(g.naam)}&email=${encodeURIComponent(g.email)}` +
    `&bedrijf=${encodeURIComponent(g.bedrijf ?? "")}&pakket=${encodeURIComponent(g.weergavePakket)}`;
  const inlogTekst = `${baseUrl.replace(/^https?:\/\//, "")}/inloggen`;
  return {
    subject: "Bevestiging van je bestelling bij Lifegix",
    html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0a0a0f; color: #ededed; border-radius: 12px;">
          <h2 style="color: ${LICHT_PAARS}; margin-bottom: 8px;">Bedankt voor je bestelling, ${escapeHtml(g.naam)}!</h2>
          <p style="color: #9ca3af; margin-bottom: 24px;">Je betaling is ontvangen. Vul hieronder je gegevens in, dan kan ik direct aan de slag. Liever eerst even bellen? Laat het me weten.</p>
${knopHtml(onboardingUrl, "Vul je gegevens in →")}

          <div style="padding: 16px; background: #1a1a2e; border-radius: 8px; border-left: 3px solid ${PAARS}; margin-bottom: 16px;">
            <p style="color: #9ca3af; margin: 0 0 6px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em;">Eenmalige betaling: voldaan</p>
            <p style="margin: 0; font-weight: 600; font-size: 15px;">${escapeHtml(g.beschrijving)}</p>
            ${g.bedrijf ? `<p style="margin: 4px 0 0 0; color: #9ca3af; font-size: 13px;">${escapeHtml(g.bedrijf)}</p>` : ""}
            <p style="margin: 8px 0 0 0; color: ${LICHT_PAARS}; font-size: 13px;">✓ Betaald. Je ontvangt de factuur apart via Moneybird.</p>
          </div>

          ${g.maandelijks > 0 ? `
          <div style="padding: 16px; background: #0d1a0d; border-radius: 8px; border-left: 3px solid #22c55e; margin-bottom: 24px;">
            <p style="color: #9ca3af; margin: 0 0 6px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em;">Maandelijks abonnement</p>
            <p style="margin: 0; font-weight: 600; font-size: 15px;">${bedragNL(g.maandelijks)} per maand</p>
            <p style="margin: 6px 0 0 0; color: #9ca3af; font-size: 13px;">Het abonnement start <strong style="color: #ededed;">1 maand na oplevering</strong> van je website. Je ontvangt hiervan bericht.</p>
            <p style="margin: 4px 0 0 0; color: #9ca3af; font-size: 13px;">Alle afschrijvingen gaan automatisch via SEPA-incasso van jouw rekening.</p>
            <p style="margin: 8px 0 0 0; color: #22c55e; font-size: 13px;">✓ Betaalgegevens opgeslagen</p>
          </div>
          ` : ""}

          <div style="background: #111827; border-radius: 8px; padding: 14px; margin-bottom: 24px;">
            <p style="margin: 0; font-size: 13px; color: #9ca3af;">
              <strong style="color: #ededed;">Je abonnement beheren of opzeggen?</strong> Log in op
              ${linkHtml(`${baseUrl}/inloggen`, inlogTekst)}
              met het e-mailadres van je bestelling. Opzeggen kan daar op elk moment. Je betaalt dan tot het einde van de maand die je al hebt betaald, en tot die datum blijft je website online.
            </p>
          </div>

          <p style="font-size: 14px; color: #9ca3af;">Vragen? Stuur een mail naar ${linkHtml(`mailto:${mailAdres}`, mailAdres)}</p>
          <p style="margin-top: 24px; font-size: 12px; color: #4b5563;">Lifegix · Warnsveld · KvK 98120336 · Vrijgesteld van BTW (KOR)</p>
        </div>
      `,
  };
}

export function meldingNieuweBetaling(g: BestelGegevens) {
  const rij = (label: string, waarde: string, extra = "") =>
    `<tr><td style="padding: 8px 0; color: #9ca3af; width: 120px;">${label}</td><td style="padding: 8px 0; ${extra}">${waarde}</td></tr>`;
  return {
    subject: `Nieuwe betaling ontvangen: ${g.naam.replace(/[\r\n]+/g, " ")}`,
    html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0a0a0f; color: #ededed; border-radius: 12px;">
          <h2 style="color: ${LICHT_PAARS}; margin-bottom: 24px;">Betaling ontvangen</h2>
          <table style="width: 100%; border-collapse: collapse;">
            ${rij("Naam", escapeHtml(g.naam), "font-weight: 600;")}
            ${g.bedrijf ? rij("Bedrijf", escapeHtml(g.bedrijf)) : ""}
            ${rij("E-mail", linkHtml(`mailto:${g.email}`, g.email))}
            ${g.telefoon ? rij("Telefoon", escapeHtml(g.telefoon)) : ""}
            ${rij("Pakket", escapeHtml(g.beschrijving))}
            ${rij("Bedrag", escapeHtml(bedragNL(g.betaald)), "font-weight: 600;")}
            ${g.maandelijks > 0 ? rij("Abonnement", `${bedragNL(g.maandelijks)} per maand, start na oplevering (handmatig activeren via /admin)`, `color: ${LICHT_PAARS};`) : ""}
            ${g.referral ? rij("Geworven door", `${escapeHtml(g.referral)} 💰`, "font-weight: 600; color: #22c55e;") : ""}
            ${g.mollieKlantId ? rij("Mollie klant-ID", `${escapeHtml(g.mollieKlantId)} <span style="color:#9ca3af;">(nodig bij abonnement activeren)</span>`, "font-family: monospace;") : ""}
          </table>
        </div>
      `,
  };
}
