import { describe, it, expect } from "vitest";
import { schoneBasisUrl } from "./basisUrl";

describe("schoneBasisUrl", () => {
  it("laat een gewone URL ongemoeid", () => {
    expect(schoneBasisUrl("https://lifegix.nl")).toBe("https://lifegix.nl");
  });
  it("haalt een onzichtbaar teken (BOM) voor de URL weg", () => {
    expect(schoneBasisUrl("﻿https://lifegix.nl")).toBe("https://lifegix.nl");
    expect(schoneBasisUrl("https://lifegix.nl​")).toBe("https://lifegix.nl");
  });
  it("haalt spaties, nieuwe regels en een slash aan het eind weg", () => {
    expect(schoneBasisUrl("  https://lifegix.nl/\n")).toBe("https://lifegix.nl");
  });
  it("valt terug op de standaard als de waarde ontbreekt of geen URL is", () => {
    expect(schoneBasisUrl(undefined)).toBe("https://lifegix.nl");
    expect(schoneBasisUrl("")).toBe("https://lifegix.nl");
    expect(schoneBasisUrl("lifegix.nl")).toBe("https://lifegix.nl");
    expect(schoneBasisUrl("javascript:alert(1)")).toBe("https://lifegix.nl");
  });
});
