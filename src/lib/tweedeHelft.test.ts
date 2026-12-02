import { describe, expect, it } from "vitest";
import { controleerAanmelding, meldingHtml, onderwerp, teVeelAanvragen } from "@/lib/tweedeHelft";

const goed = {
  naam: "Sanne de Vries",
  mail: "sanne@example.org",
  wat: ["Voetbalschoenen"],
  maat: "36",
  hoe: "Ik breng het zelf naar de club",
};

describe("controleerAanmelding", () => {
  it("accepteert een volledige aanmelding", () => {
    const r = controleerAanmelding(goed);
    expect(r.ok).toBe(true);
  });

  it("weigert een ontbrekende naam, ongeldig adres, lege keuze en onbekende optie", () => {
    expect(controleerAanmelding({ ...goed, naam: "  " })).toEqual({ ok: false, fout: "Vul je naam in." });
    expect(controleerAanmelding({ ...goed, mail: "geen-adres" }).ok).toBe(false);
    expect(controleerAanmelding({ ...goed, wat: [] }).ok).toBe(false);
    expect(controleerAanmelding({ ...goed, wat: ["Auto's"] }).ok).toBe(false);
    expect(controleerAanmelding({ ...goed, hoe: "iets anders" }).ok).toBe(false);
    expect(controleerAanmelding(null).ok).toBe(false);
  });

  it("haalt regeleinden uit de tekst (geen vreemde onderwerpregel) en kapt lange tekst af", () => {
    const r = controleerAanmelding({ ...goed, naam: "Piet\r\nBcc: x@y.nl" + "a".repeat(300) });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.aanmelding.naam).not.toMatch(/[\r\n]/);
      expect(r.aanmelding.naam.length).toBeLessThanOrEqual(100);
      expect(onderwerp(r.aanmelding)).not.toMatch(/[\r\n]/);
    }
  });
});

describe("meldingHtml", () => {
  it("escapet wat de bezoeker invult", () => {
    const r = controleerAanmelding({ ...goed, naam: "<script>alert(1)</script>", maat: '"><img src=x>' });
    expect(r.ok).toBe(true);
    if (r.ok) {
      const html = meldingHtml(r.aanmelding);
      expect(html).not.toContain("<script>");
      expect(html).not.toContain("<img src=x>");
      expect(html).toContain("&lt;script&gt;");
    }
  });
});

describe("teVeelAanvragen", () => {
  it("laat er vijf per uur door en stopt de zesde", () => {
    const ip = "test-" + Math.random();
    const t = 1_000_000;
    for (let i = 0; i < 5; i++) expect(teVeelAanvragen(ip, t + i)).toBe(false);
    expect(teVeelAanvragen(ip, t + 10)).toBe(true);
    expect(teVeelAanvragen(ip, t + 60 * 60 * 1000 + 100)).toBe(false);
  });
});
