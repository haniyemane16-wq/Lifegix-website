import { describe, expect, it, vi } from "vitest";
import { abonnementGestartMail, voornaamVan } from "./activatieMails";
import { zetKlantLive } from "./klantLive";
import { klantBevestiging } from "./opzegMails";

describe("abonnementGestartMail", () => {
  it("bevat pakket, bedrag, datum en opzegtekst, en niets onprofessioneels", () => {
    const m = abonnementGestartMail("Hanibal Yemane", "Website Starter", "50.00", "2027-01-05");
    expect(m.subject).toBe("Je abonnement bij Lifegix is gestart");
    expect(m.html).toContain("Hoi Hanibal,");
    expect(m.html).toContain("Website Starter");
    expect(m.html).toContain("€50,00 per maand");
    expect(m.html).toContain("5 januari 2027");
    expect(m.html).toContain("lifegix.nl/inloggen");
    expect(m.html).not.toContain("ga je goed");
  });
  it("escapet invoer en valt terug op nette standaardwaarden", () => {
    const m = abonnementGestartMail('<b>x</b>', "<script>1</script>", "25", "2027-01-05");
    expect(m.html).not.toContain("<script>");
    expect(abonnementGestartMail(null, "", "25", "2027-01-05").html).toContain("Hoi daar,");
    expect(abonnementGestartMail(null, "", "25", "2027-01-05").html).toContain("Maandelijks abonnement");
    expect(voornaamVan("  ")).toBe("daar");
  });
});

describe("opzegmail", () => {
  it("heeft geen 'Het ga je goed' meer", () => {
    expect(klantBevestiging("Jan", []).html).not.toContain("ga je goed");
  });
});

describe("zetKlantLive", () => {
  it("zoekt op e-mail en zet Live, Abonnement en maandbedrag", async () => {
    const f = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ results: [{ id: "p1" }] }) })
      .mockResolvedValueOnce({ ok: true });
    expect(await zetKlantLive("a@b.nl", 50, "tok", f as never)).toBe(true);
    const body = JSON.parse(f.mock.calls[1][1].body);
    expect(body.properties.Status.select.name).toBe("✅ Live");
    expect(body.properties.Abonnement.checkbox).toBe(true);
    expect(body.properties["Maandelijks bedrag"].number).toBe(50);
  });
  it("faalt zacht zonder token, zonder klant of bij een fout", async () => {
    expect(await zetKlantLive("a@b.nl", 5, undefined, vi.fn() as never)).toBe(false);
    const geen = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ results: [] }) });
    expect(await zetKlantLive("a@b.nl", 5, "tok", geen as never)).toBe(false);
    const kapot = vi.fn().mockRejectedValue(new Error("net"));
    expect(await zetKlantLive("a@b.nl", 5, "tok", kapot as never)).toBe(false);
  });
});
