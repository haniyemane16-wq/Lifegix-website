import { describe, it, expect, vi } from "vitest";
import { lopendeAbonnementen, zegOp, formatDatum, formatBedrag, type AbonnementenApi } from "./opzeggen";

function nepApi(abonnementen: Array<Record<string, unknown>>) {
  const cancel = vi.fn(async () => ({}));
  const api = {
    page: vi.fn(async () => abonnementen),
    cancel,
  } as unknown as AbonnementenApi;
  return { api, cancel };
}

describe("lopendeAbonnementen", () => {
  it("neemt alleen actieve en wachtende abonnementen mee", async () => {
    const { api } = nepApi([
      { id: "sub_1", status: "active", nextPaymentDate: "2026-12-28", amount: { value: "25.00", currency: "EUR" } },
      { id: "sub_2", status: "canceled" },
      { id: "sub_3", status: "pending", nextPaymentDate: "2026-12-30" },
      { id: "sub_4", status: "completed" },
    ]);
    const r = await lopendeAbonnementen(api, "cst_1");
    expect(r.map((s) => s.id)).toEqual(["sub_1", "sub_3"]);
    expect(r[0].eindDatum).toBe("2026-12-28");
    expect(r[0].bedragPerMaand).toBe("25.00");
  });

  it("geeft een lege lijst als er niets loopt", async () => {
    const { api } = nepApi([{ id: "sub_2", status: "canceled" }]);
    expect(await lopendeAbonnementen(api, "cst_1")).toEqual([]);
  });
});

describe("zegOp", () => {
  it("annuleert alle lopende abonnementen en laat andere met rust", async () => {
    const { api, cancel } = nepApi([
      { id: "sub_1", status: "active", nextPaymentDate: "2026-12-28" },
      { id: "sub_2", status: "canceled" },
    ]);
    const r = await zegOp(api, "cst_1");
    expect(r.map((s) => s.id)).toEqual(["sub_1"]);
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(cancel).toHaveBeenCalledWith("sub_1", { customerId: "cst_1" });
  });

  it("doet niets en annuleert niets als er geen lopend abonnement is (dubbel klikken)", async () => {
    const { api, cancel } = nepApi([{ id: "sub_1", status: "canceled" }]);
    expect(await zegOp(api, "cst_1")).toEqual([]);
    expect(cancel).not.toHaveBeenCalled();
  });
});

describe("opmaak", () => {
  it("zet een datum om naar Nederlands zonder tijdzoneverschuiving", () => {
    expect(formatDatum("2026-12-01")).toBe("1 december 2026");
    expect(formatDatum("2026-01-31")).toBe("31 januari 2026");
  });
  it("valt netjes terug als de datum ontbreekt of ongeldig is", () => {
    expect(formatDatum(null)).toBe("het einde van de lopende maand");
    expect(formatDatum("onzin")).toBe("het einde van de lopende maand");
  });
  it("maakt een bedrag met komma", () => {
    expect(formatBedrag("25.00")).toBe("€25,00");
    expect(formatBedrag("")).toBe("");
  });
});
