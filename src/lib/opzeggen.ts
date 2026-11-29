// Logica rond het opzeggen van een abonnement. De Mollie-client wordt als
// parameter meegegeven, zodat dit zonder netwerk getest kan worden.

export interface MollieAbonnement {
  id: string;
  status: string;
  nextPaymentDate?: string;
  description?: string;
  amount?: { value: string; currency: string };
}

export interface AbonnementenApi {
  page(params: { customerId: string }): Promise<Iterable<MollieAbonnement>>;
  cancel(id: string, params: { customerId: string }): Promise<unknown>;
}

export interface LopendAbonnement {
  id: string;
  omschrijving: string;
  bedragPerMaand: string; // bijv. "25.00"
  /** Eerstvolgende incassodatum (YYYY-MM-DD). Tot dan is de maand betaald. */
  eindDatum: string | null;
}

const LOPEND = new Set(["active", "pending"]);

export async function lopendeAbonnementen(
  api: AbonnementenApi,
  customerId: string
): Promise<LopendAbonnement[]> {
  const alle = Array.from(await api.page({ customerId }));
  return alle
    .filter((s) => LOPEND.has(s.status))
    .map((s) => ({
      id: s.id,
      omschrijving: s.description ?? "Maandelijks abonnement",
      bedragPerMaand: s.amount?.value ?? "",
      eindDatum: s.nextPaymentDate ?? null,
    }));
}

/** Zegt alle lopende abonnementen van de klant op. Geeft de opgezegde terug. */
export async function zegOp(api: AbonnementenApi, customerId: string): Promise<LopendAbonnement[]> {
  const lopend = await lopendeAbonnementen(api, customerId);
  for (const s of lopend) {
    await api.cancel(s.id, { customerId });
  }
  return lopend;
}

/** "2026-12-28" wordt "28 december 2026". Zonder tijdzone-verschuiving. */
export function formatDatum(iso: string | null): string {
  if (!iso) return "het einde van de lopende maand";
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return "het einde van de lopende maand";
  return d.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function formatBedrag(waarde: string): string {
  if (!waarde.trim()) return "";
  const n = Number(waarde);
  if (!Number.isFinite(n)) return "";
  return `€${n.toFixed(2).replace(".", ",")}`;
}
