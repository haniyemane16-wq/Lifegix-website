// Haalt een klant (op e-mailadres) uit alle apps: Mollie, Notion en Moneybird.
// De echte koppelingen worden als "poorten" meegegeven, zodat deze logica
// zonder netwerk getest kan worden. Zie klantVerwijderenKoppelingen.ts.

export interface MollieGevonden {
  id: string;
  naam: string;
  /** Aantal lopende abonnementen. Die worden door Mollie mee gestopt. */
  lopendeAbonnementen: number;
}
export interface NotionGevonden {
  id: string;
  titel: string;
}
export interface MoneybirdGevonden {
  id: string;
  naam: string;
  /** Aantal facturen. Facturen moeten wettelijk bewaard blijven, dus dan wordt het contact niet verwijderd. */
  facturen: number;
}

export interface Gevonden {
  mollie: MollieGevonden[];
  notion: NotionGevonden[];
  moneybird: MoneybirdGevonden[];
  /** Systemen waar het zoeken niet lukte (bijv. een ontbrekende sleutel). */
  fouten: { systeem: "Mollie" | "Notion" | "Moneybird"; melding: string }[];
}

export interface Poorten {
  zoekMollie(email: string): Promise<MollieGevonden[]>;
  zoekNotion(email: string): Promise<NotionGevonden[]>;
  zoekMoneybird(email: string): Promise<MoneybirdGevonden[]>;
  verwijderMollie(id: string): Promise<void>;
  archiveerNotion(id: string): Promise<void>;
  verwijderMoneybird(id: string): Promise<void>;
}

export interface Resultaat {
  systeem: "Mollie" | "Notion" | "Moneybird";
  omschrijving: string;
  uitkomst: "verwijderd" | "overgeslagen" | "fout";
  toelichting: string;
}

export async function zoekKlant(p: Poorten, email: string): Promise<Gevonden> {
  // Elk systeem apart: als één koppeling faalt, blijft de rest zichtbaar.
  const [mollie, notion, moneybird] = await Promise.allSettled([
    p.zoekMollie(email),
    p.zoekNotion(email),
    p.zoekMoneybird(email),
  ]);
  const fouten: Gevonden["fouten"] = [];
  const waarde = <T,>(r: PromiseSettledResult<T[]>, systeem: Resultaat["systeem"]): T[] => {
    if (r.status === "fulfilled") return r.value;
    fouten.push({ systeem, melding: r.reason instanceof Error ? r.reason.message : "Onbekende fout" });
    return [];
  };
  return {
    mollie: waarde(mollie, "Mollie"),
    notion: waarde(notion, "Notion"),
    moneybird: waarde(moneybird, "Moneybird"),
    fouten,
  };
}

export async function verwijderKlant(p: Poorten, email: string): Promise<Resultaat[]> {
  const g = await zoekKlant(p, email);
  const uit: Resultaat[] = g.fouten.map((f) => ({
    systeem: f.systeem,
    omschrijving: "Zoeken",
    uitkomst: "fout" as const,
    toelichting: `Zoeken lukte niet, hier is niets verwijderd: ${f.melding}`,
  }));

  async function probeer(
    systeem: Resultaat["systeem"],
    omschrijving: string,
    actie: () => Promise<void>,
    toelichting: string
  ) {
    try {
      await actie();
      uit.push({ systeem, omschrijving, uitkomst: "verwijderd", toelichting });
    } catch (err) {
      uit.push({
        systeem,
        omschrijving,
        uitkomst: "fout",
        toelichting: err instanceof Error ? err.message : "Onbekende fout",
      });
    }
  }

  for (const k of g.mollie) {
    await probeer(
      "Mollie",
      `${k.naam} (${k.id})`,
      () => p.verwijderMollie(k.id),
      k.lopendeAbonnementen > 0
        ? `Klant verwijderd, ${k.lopendeAbonnementen} lopend abonnement is mee gestopt. Betalingen blijven bij Mollie bewaard.`
        : "Klant verwijderd. Betalingen blijven bij Mollie bewaard."
    );
  }
  for (const r of g.notion) {
    await probeer("Notion", r.titel || r.id, () => p.archiveerNotion(r.id), "Rij naar de prullenbak van Notion verplaatst, daar kun je hem nog terughalen.");
  }
  for (const c of g.moneybird) {
    if (c.facturen > 0) {
      uit.push({
        systeem: "Moneybird",
        omschrijving: c.naam || c.id,
        uitkomst: "overgeslagen",
        toelichting: `${c.facturen} factuur/facturen: die moeten wettelijk 7 jaar bewaard blijven, dus het contact blijft staan.`,
      });
    } else {
      await probeer("Moneybird", c.naam || c.id, () => p.verwijderMoneybird(c.id), "Contact verwijderd.");
    }
  }
  return uit;
}
