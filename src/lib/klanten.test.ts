import { describe, it, expect, vi } from "vitest";
import { zoekKlantOpEmail, leesMetadata, metadataSamenvoegen, dagenTot, isEmail, type KlantenApi } from "./klanten";

describe("zoekKlantOpEmail", () => {
  it("vindt een klant ongeacht hoofdletters en spaties", async () => {
    const api = { page: vi.fn(async () => [{ id: "cst_1", email: "Jan@Test.nl" }, { id: "cst_2", email: "piet@test.nl" }]) } as unknown as KlantenApi;
    expect((await zoekKlantOpEmail(api, " jan@test.nl "))?.id).toBe("cst_1");
  });
  it("zoekt door op volgende pagina's", async () => {
    const pagina2 = Object.assign([{ id: "cst_9", email: "ver@weg.nl" }], { nextPage: null });
    const pagina1 = Object.assign([{ id: "cst_1", email: "a@a.nl" }], { nextPage: async () => pagina2 });
    const api = { page: async () => pagina1 } as unknown as KlantenApi;
    expect((await zoekKlantOpEmail(api, "ver@weg.nl"))?.id).toBe("cst_9");
  });
  it("geeft null als het adres onbekend is", async () => {
    const api = { page: async () => [{ id: "cst_1", email: "a@a.nl" }, { id: "cst_2", email: null }] } as unknown as KlantenApi;
    expect(await zoekKlantOpEmail(api, "onbekend@test.nl")).toBeNull();
  });
});

describe("metadata", () => {
  it("leest tekst, object en rommel", () => {
    expect(leesMetadata('{"a":1}')).toEqual({ a: 1 });
    expect(leesMetadata({ a: 1 })).toEqual({ a: 1 });
    expect(leesMetadata("geen json")).toEqual({});
    expect(leesMetadata(undefined)).toEqual({});
    expect(leesMetadata(null)).toEqual({});
  });
  it("voegt samen en behoudt het bestaande formaat en de bestaande velden", () => {
    expect(metadataSamenvoegen('{"maandelijksBedrag":"25"}', { opzegEind: "2026-12-28" })).toBe('{"maandelijksBedrag":"25","opzegEind":"2026-12-28"}');
    expect(metadataSamenvoegen({ maandelijksBedrag: "25" }, { opzegEind: "2026-12-28" })).toEqual({ maandelijksBedrag: "25", opzegEind: "2026-12-28" });
    expect(metadataSamenvoegen(undefined, { x: 1 })).toEqual({ x: 1 });
  });
});

describe("dagenTot", () => {
  const nu = new Date(Date.UTC(2026, 11, 11, 15, 30));
  it("telt hele kalenderdagen", () => {
    expect(dagenTot("2026-12-28", nu)).toBe(17);
    expect(dagenTot("2026-12-12", nu)).toBe(1);
    expect(dagenTot("2026-12-11", nu)).toBe(0);
  });
  it("is nooit negatief en kan tegen onzin", () => {
    expect(dagenTot("2026-12-01", nu)).toBe(0);
    expect(dagenTot("onzin", nu)).toBe(0);
  });
});

describe("isEmail", () => {
  it("herkent geldige en ongeldige adressen", () => {
    expect(isEmail("jan@test.nl")).toBe(true);
    expect(isEmail("jan@test")).toBe(false);
    expect(isEmail("jan test@x.nl")).toBe(false);
    expect(isEmail("")).toBe(false);
  });
});
