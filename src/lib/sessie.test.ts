import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { maakSessieToken, leesSessieToken } from "./sessie";

describe("sessie", () => {
  beforeEach(() => vi.stubEnv("INTAKE_TOKEN_SECRET", "test-secret-minstens-32-tekens-lang"));
  afterEach(() => vi.unstubAllEnvs());

  it("een gemaakt token geeft het klant-ID terug", () => {
    expect(leesSessieToken(maakSessieToken("cst_abc"))?.c).toBe("cst_abc");
  });
  it("verwerpt lege, kapotte en geknoeide tokens", () => {
    expect(leesSessieToken(undefined)).toBeNull();
    expect(leesSessieToken("")).toBeNull();
    expect(leesSessieToken("a.b")).toBeNull();
    const t = maakSessieToken("cst_abc");
    expect(leesSessieToken(t.slice(0, -1) + (t.endsWith("a") ? "b" : "a"))).toBeNull();
  });
  it("verwerpt een aangepast klant-ID", () => {
    const [, sig] = maakSessieToken("cst_abc").split(".");
    const vals = Buffer.from(JSON.stringify({ c: "cst_ander", exp: 9999999999 })).toString("base64url");
    expect(leesSessieToken(`${vals}.${sig}`)).toBeNull();
  });
  it("verwerpt een verlopen sessie", () => {
    expect(leesSessieToken(maakSessieToken("cst_abc", Date.now() - 15 * 24 * 3600 * 1000))).toBeNull();
  });
  it("verwerpt een token met een ander geheim", () => {
    const t = maakSessieToken("cst_abc");
    vi.stubEnv("INTAKE_TOKEN_SECRET", "een-heel-ander-secret-32-tekens!!");
    expect(leesSessieToken(t)).toBeNull();
  });
  it("een inlogcode is geen sessie", () => {
    expect(leesSessieToken("ABCD2345")).toBeNull();
  });
});
