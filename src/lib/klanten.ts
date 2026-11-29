import { normaliseerEmail } from "./inlogCode";

// Hulpfuncties rond Mollie-klanten. De Mollie-client wordt als parameter
// meegegeven, zodat dit zonder netwerk getest kan worden.

export interface MollieKlant {
  id: string;
  name?: string | null;
  email?: string | null;
  metadata?: unknown;
}

interface KlantPagina extends Iterable<MollieKlant> {
  nextPage?: (() => Promise<KlantPagina>) | null;
}

export interface KlantenApi {
  page(params: { limit: number }): Promise<KlantPagina>;
}

/** Zoekt de Mollie-klant met dit e-mailadres (Mollie kent geen zoekfunctie op e-mail). */
export async function zoekKlantOpEmail(api: KlantenApi, email: string): Promise<MollieKlant | null> {
  const gezocht = normaliseerEmail(email);
  let pagina: KlantPagina | null = await api.page({ limit: 250 });
  for (let i = 0; i < 40 && pagina; i++) {
    for (const k of pagina) {
      if (k.email && normaliseerEmail(k.email) === gezocht) return k;
    }
    pagina = pagina.nextPage ? await pagina.nextPage() : null;
  }
  return null;
}

/** Metadata kan bij Mollie een tekst (JSON) of een object zijn. */
export function leesMetadata(m: unknown): Record<string, unknown> {
  if (typeof m === "string") {
    try {
      const p = JSON.parse(m);
      return p && typeof p === "object" ? (p as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  return m && typeof m === "object" ? { ...(m as Record<string, unknown>) } : {};
}

/** Schrijft nieuwe metadata in hetzelfde formaat terug als het origineel (tekst of object). */
export function metadataSamenvoegen(origineel: unknown, extra: Record<string, unknown>): string | Record<string, unknown> {
  const samen = { ...leesMetadata(origineel), ...extra };
  return typeof origineel === "string" ? JSON.stringify(samen) : samen;
}

/** Hele kalenderdagen van vandaag tot en met de einddatum (YYYY-MM-DD). Nooit negatief. */
export function dagenTot(iso: string, nu: Date = new Date()): number {
  const eind = new Date(`${iso}T00:00:00Z`).getTime();
  if (Number.isNaN(eind)) return 0;
  const vandaag = Date.UTC(nu.getUTCFullYear(), nu.getUTCMonth(), nu.getUTCDate());
  return Math.max(0, Math.round((eind - vandaag) / 86_400_000));
}

export function isEmail(s: string): boolean {
  return s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}
