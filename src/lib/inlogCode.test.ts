import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { maakInlogCode, controleerInlogCode, toonCode } from "./inlogCode";

const NU = Date.UTC(2026, 11, 1, 12, 0, 0);

describe("inlogCode", () => {
  beforeEach(() => vi.stubEnv("INTAKE_TOKEN_SECRET", "test-secret-minstens-32-tekens-lang"));
  afterEach(() => vi.unstubAllEnvs());

  it("maakt een code van 8 tekens zonder verwarrende tekens", () => {
    const code = maakInlogCode("jan@test.nl", NU);
    expect(code).toMatch(/^[A-HJ-NP-Z2-9]{8}$/);
  });

  it("geeft binnen hetzelfde venster dezelfde code, ongeacht hoofdletters en spaties", () => {
    expect(maakInlogCode("Jan@Test.nl ", NU)).toBe(maakInlogCode("jan@test.nl", NU + 60_000));
  });

  it("geeft verschillende codes voor verschillende adressen", () => {
    expect(maakInlogCode("jan@test.nl", NU)).not.toBe(maakInlogCode("piet@test.nl", NU));
  });

  it("accepteert de juiste code, ook met streepje, spaties en kleine letters", () => {
    const code = maakInlogCode("jan@test.nl", NU);
    expect(controleerInlogCode("jan@test.nl", code, NU)).toBe(true);
    expect(controleerInlogCode("jan@test.nl", toonCode(code).toLowerCase(), NU)).toBe(true);
    expect(controleerInlogCode("jan@test.nl", ` ${code.slice(0, 4)} ${code.slice(4)} `, NU)).toBe(true);
  });

  it("verwerpt een verkeerde code of een code van een ander adres", () => {
    const code = maakInlogCode("jan@test.nl", NU);
    expect(controleerInlogCode("jan@test.nl", "AAAAAAAA", NU)).toBe(false);
    expect(controleerInlogCode("piet@test.nl", code, NU)).toBe(false);
    expect(controleerInlogCode("jan@test.nl", "", NU)).toBe(false);
    expect(controleerInlogCode("jan@test.nl", code.slice(0, 7), NU)).toBe(false);
  });

  it("is nog geldig in het volgende venster maar niet meer daarna", () => {
    const code = maakInlogCode("jan@test.nl", NU);
    expect(controleerInlogCode("jan@test.nl", code, NU + 11 * 60_000)).toBe(true);
    expect(controleerInlogCode("jan@test.nl", code, NU + 25 * 60_000)).toBe(false);
  });

  it("verwerpt een code met een ander geheim", () => {
    const code = maakInlogCode("jan@test.nl", NU);
    vi.stubEnv("INTAKE_TOKEN_SECRET", "een-heel-ander-secret-32-tekens!!");
    expect(controleerInlogCode("jan@test.nl", code, NU)).toBe(false);
  });
});
