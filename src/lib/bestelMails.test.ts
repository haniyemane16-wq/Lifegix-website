import { describe, it, expect } from "vitest";
import { bedragNL, bevestigingKlant, meldingNieuweBetaling, knopHtml, type BestelGegevens } from "./bestelMails";

const basis: BestelGegevens = {
  naam: "Hanibal",
  email: "h@voorbeeld.nl",
  bedrijf: "De Tweede Helft",
  telefoon: "0612345678",
  beschrijving: "Website Starter + FAQ Chatbot",
  weergavePakket: "Bundel Starter",
  maandelijks: 50,
  betaald: "500.00",
  mollieKlantId: "cst_123",
};

describe("bedragNL", () => {
  it("zet punt om in komma en toont altijd twee decimalen", () => {
    expect(bedragNL(50)).toBe("€50,00");
    expect(bedragNL("0.03")).toBe("€0,03");
    expect(bedragNL("149.5")).toBe("€149,50");
  });
  it("geeft niets terug bij een onleesbaar bedrag", () => {
    expect(bedragNL("abc")).toBe("");
  });
});

describe("bevestiging aan de klant", () => {
  const m = bevestigingKlant(basis, "https://lifegix.nl", "lifegix.contact@gmail.com");

  it("heeft geen lange streepjes in onderwerp of tekst", () => {
    expect(m.subject).not.toContain("—");
    expect(m.html).not.toContain("—");
  });
  it("toont bedragen met een komma", () => {
    expect(m.html).toContain("€50,00 per maand");
    expect(m.html).not.toContain("€50.00");
  });
  it("heeft een knop met achtergrondkleur die ook in Outlook werkt", () => {
    expect(m.html).toContain('bgcolor="#7c3aed"');
    expect(m.html).toContain("Vul je gegevens in");
    expect(m.html).toContain("&amp;email=");
  });
  it("laat het abonnementsblok weg zonder maandbedrag", () => {
    const zonder = bevestigingKlant({ ...basis, maandelijks: 0 }, "https://lifegix.nl", "x@y.nl");
    expect(zonder.html).not.toContain("Maandelijks abonnement");
  });
  it("zet ingevulde tekst veilig in de mail", () => {
    const gevaarlijk = bevestigingKlant(
      { ...basis, naam: '<script>alert(1)</script>', bedrijf: '"><img src=x onerror=alert(1)>' },
      "https://lifegix.nl",
      "x@y.nl"
    );
    expect(gevaarlijk.html).not.toContain("<script>");
    expect(gevaarlijk.html).not.toContain("<img src=x");
    expect(gevaarlijk.html).toContain("&lt;script&gt;");
  });
});

describe("melding aan Hanibal", () => {
  it("heeft geen lang streepje en een veilige, korte onderwerpregel", () => {
    const m = meldingNieuweBetaling({ ...basis, naam: "Piet\r\nBcc: x@y.nl" });
    expect(m.subject).not.toContain("—");
    expect(m.subject).not.toMatch(/[\r\n]/);
  });
  it("toont het betaalde bedrag en het abonnement met komma", () => {
    const m = meldingNieuweBetaling({ ...basis, betaald: "0.01", maandelijks: 0.03 });
    expect(m.html).toContain("€0,01");
    expect(m.html).toContain("€0,03 per maand");
  });
  it("zet ingevulde tekst veilig in de mail", () => {
    const m = meldingNieuweBetaling({ ...basis, naam: "<b>x</b>", telefoon: "<i>1</i>" });
    expect(m.html).not.toContain("<b>x</b>");
    expect(m.html).not.toContain("<i>1</i>");
  });
});

describe("knopHtml", () => {
  it("escaped de tekst en de link", () => {
    const k = knopHtml('https://a.nl/?x="1"&y=2', "<Klik>");
    expect(k).toContain("&quot;1&quot;&amp;y=2");
    expect(k).toContain("&lt;Klik&gt;");
  });
});
