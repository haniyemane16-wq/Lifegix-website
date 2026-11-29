import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { createOpzegToken, verifyOpzegToken } from "./opzegToken";

describe("opzegToken", () => {
  beforeEach(() => {
    vi.stubEnv("INTAKE_TOKEN_SECRET", "test-secret-minstens-32-tekens-lang");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("een gemaakt token geeft het klant-ID terug", () => {
    const token = createOpzegToken("cst_abc123");
    expect(verifyOpzegToken(token)?.c).toBe("cst_abc123");
  });

  it("verwerpt een geknoeide handtekening", () => {
    const token = createOpzegToken("cst_abc123");
    const geknoeid = token.slice(0, -1) + (token.endsWith("a") ? "b" : "a");
    expect(verifyOpzegToken(geknoeid)).toBeNull();
  });

  it("verwerpt een token waarvan het klant-ID is aangepast", () => {
    const token = createOpzegToken("cst_abc123");
    const [, sig] = token.split(".");
    const vals = Buffer.from(JSON.stringify({ c: "cst_andere", exp: 9999999999 })).toString("base64url");
    expect(verifyOpzegToken(`${vals}.${sig}`)).toBeNull();
  });

  it("verwerpt een token met een ander geheim", () => {
    const token = createOpzegToken("cst_abc123");
    vi.stubEnv("INTAKE_TOKEN_SECRET", "een-heel-ander-secret-32-tekens!!");
    expect(verifyOpzegToken(token)).toBeNull();
  });

  it("verwerpt een verlopen token", () => {
    const token = createOpzegToken("cst_abc123", Date.now() - 4 * 365 * 24 * 3600 * 1000);
    expect(verifyOpzegToken(token)).toBeNull();
  });

  it("verwerpt rommel en lege invoer", () => {
    expect(verifyOpzegToken("")).toBeNull();
    expect(verifyOpzegToken("geen-punt")).toBeNull();
    expect(verifyOpzegToken("a.b")).toBeNull();
  });

  it("accepteert geen intake-token als opzegtoken", async () => {
    const { createLeadToken } = await import("./token");
    const lead = createLeadToken({ name: "Jan", email: "jan@test.nl" });
    expect(verifyOpzegToken(lead)).toBeNull();
  });
});
