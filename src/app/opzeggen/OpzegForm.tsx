"use client";

import { useState } from "react";

export default function OpzegForm({ token, eindTekst }: { token: string; eindTekst: string }) {
  const [stap, setStap] = useState<"vraag" | "bevestig" | "bezig" | "klaar">("vraag");
  const [fout, setFout] = useState("");
  const [eindDatum, setEindDatum] = useState(eindTekst);

  async function opzeggen() {
    setStap("bezig");
    setFout("");
    try {
      const res = await fetch("/api/opzeggen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; eindTekst?: string };
      if (!res.ok || !data.ok) {
        setFout(data.error ?? "Opzeggen is niet gelukt. Stuur een mail naar hanibal@lifegix.nl.");
        setStap("bevestig");
        return;
      }
      if (data.eindTekst) setEindDatum(data.eindTekst);
      setStap("klaar");
    } catch {
      setFout("Geen verbinding. Probeer het zo nog eens, of mail naar hanibal@lifegix.nl.");
      setStap("bevestig");
    }
  }

  if (stap === "klaar") {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="text-xl font-semibold text-white mb-2">Je abonnement is opgezegd</h2>
        <p className="text-white/60 text-sm leading-relaxed">
          Er worden geen maandbedragen meer afgeschreven na {eindDatum}. Tot die datum blijft je website online. Je krijgt een bevestiging per mail.
        </p>
      </div>
    );
  }

  return (
    <div>
      {fout && (
        <p role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {fout}
        </p>
      )}
      {stap === "vraag" ? (
        <button
          type="button"
          onClick={() => setStap("bevestig")}
          className="px-6 py-3 rounded-xl border border-white/15 text-white/80 hover:bg-white/5 text-sm font-semibold transition-colors"
        >
          Abonnement opzeggen
        </button>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="text-white font-semibold mb-1">Weet je het zeker?</p>
          <p className="text-white/60 text-sm leading-relaxed mb-5">
            Je abonnement loopt nog tot {eindDatum}. Daarna wordt er niet meer afgeschreven en stopt de hosting van je website.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={opzeggen}
              disabled={stap === "bezig"}
              className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-60 text-white text-sm font-semibold transition-colors"
            >
              {stap === "bezig" ? "Bezig…" : "Ja, zeg mijn abonnement op"}
            </button>
            <button
              type="button"
              onClick={() => setStap("vraag")}
              disabled={stap === "bezig"}
              className="px-6 py-3 rounded-xl border border-white/15 text-white/80 hover:bg-white/5 text-sm font-semibold transition-colors"
            >
              Nee, laat het lopen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
