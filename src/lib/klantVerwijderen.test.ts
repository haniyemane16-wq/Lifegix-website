import { describe, it, expect, vi } from "vitest";
import { zoekKlant, verwijderKlant, type Poorten } from "./klantVerwijderen";

function nepPoorten(over: Partial<Poorten> = {}) {
  const p = {
    zoekMollie: vi.fn(async () => [{ id: "cst_1", naam: "Hanibal", lopendeAbonnementen: 1 }]),
    zoekNotion: vi.fn(async () => [{ id: "pg_1", titel: "De Tweede Helft" }]),
    zoekMoneybird: vi.fn(async () => [{ id: "mb_1", naam: "De Tweede Helft", facturen: 0 }]),
    verwijderMollie: vi.fn(async () => {}),
    archiveerNotion: vi.fn(async () => {}),
    verwijderMoneybird: vi.fn(async () => {}),
    ...over,
  };
  return p as typeof p & Poorten;
}

describe("zoekKlant", () => {
  it("verwijdert niets, het zoekt alleen", async () => {
    const p = nepPoorten();
    const g = await zoekKlant(p, "a@b.nl");
    expect(g.mollie).toHaveLength(1);
    expect(g.notion).toHaveLength(1);
    expect(g.moneybird).toHaveLength(1);
    expect(p.verwijderMollie).not.toHaveBeenCalled();
    expect(p.archiveerNotion).not.toHaveBeenCalled();
    expect(p.verwijderMoneybird).not.toHaveBeenCalled();
  });
  it("laat de rest zien als één systeem faalt", async () => {
    const p = nepPoorten({ zoekMoneybird: vi.fn(async () => { throw new Error("geen token"); }) });
    const g = await zoekKlant(p, "a@b.nl");
    expect(g.mollie).toHaveLength(1);
    expect(g.fouten).toEqual([{ systeem: "Moneybird", melding: "geen token" }]);
  });
});

describe("verwijderKlant", () => {
  it("haalt de klant uit alle drie de systemen", async () => {
    const p = nepPoorten();
    const r = await verwijderKlant(p, "a@b.nl");
    expect(p.verwijderMollie).toHaveBeenCalledWith("cst_1");
    expect(p.archiveerNotion).toHaveBeenCalledWith("pg_1");
    expect(p.verwijderMoneybird).toHaveBeenCalledWith("mb_1");
    expect(r.every((x) => x.uitkomst === "verwijderd")).toBe(true);
    expect(r.find((x) => x.systeem === "Mollie")?.toelichting).toContain("abonnement");
  });
  it("laat een Moneybird-contact met facturen staan (bewaarplicht)", async () => {
    const p = nepPoorten({ zoekMoneybird: vi.fn(async () => [{ id: "mb_1", naam: "X", facturen: 2 }]) });
    const r = await verwijderKlant(p, "a@b.nl");
    expect(p.verwijderMoneybird).not.toHaveBeenCalled();
    const mb = r.find((x) => x.systeem === "Moneybird");
    expect(mb?.uitkomst).toBe("overgeslagen");
    expect(mb?.toelichting).toContain("7 jaar");
  });
  it("gaat door met de rest als één verwijdering faalt en meldt de fout", async () => {
    const p = nepPoorten({ verwijderMollie: vi.fn(async () => { throw new Error("Mollie weigert"); }) });
    const r = await verwijderKlant(p, "a@b.nl");
    expect(r.find((x) => x.systeem === "Mollie")).toMatchObject({ uitkomst: "fout", toelichting: "Mollie weigert" });
    expect(p.archiveerNotion).toHaveBeenCalled();
  });
  it("verwijdert niets uit een systeem waar het zoeken mislukte en meldt dat", async () => {
    const p = nepPoorten({ zoekNotion: vi.fn(async () => { throw new Error("401"); }) });
    const r = await verwijderKlant(p, "a@b.nl");
    expect(p.archiveerNotion).not.toHaveBeenCalled();
    expect(r.some((x) => x.systeem === "Notion" && x.uitkomst === "fout")).toBe(true);
  });
  it("doet niets als er niemand gevonden wordt", async () => {
    const p = nepPoorten({
      zoekMollie: vi.fn(async () => []), zoekNotion: vi.fn(async () => []), zoekMoneybird: vi.fn(async () => []),
    });
    expect(await verwijderKlant(p, "a@b.nl")).toEqual([]);
  });
});
