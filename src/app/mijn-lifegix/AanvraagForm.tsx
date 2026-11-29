"use client";

import { useState } from "react";

type Soort = "aanpassing" | "bronbestanden" | "blijven";

export default function AanvraagForm({
  soort,
  titel,
  uitleg,
  knop,
  metTekst,
}: {
  soort: Soort;
  titel: string;
  uitleg: string;
  knop: string;
  metTekst: boolean;
}) {
  const [bericht, setBericht] = useState("");
  const [status, setStatus] = useState<"rust" | "bezig" | "klaar">("rust");
  const [fout, setFout] = useState("");

  async function verstuur(e: React.FormEvent) {
    e.preventDefault();
    setStatus("bezig");
    setFout("");
    try {
      const res = await fetch("/api/mijn/aanvraag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ soort, bericht }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setFout(data.error ?? "Versturen is niet gelukt. Mail naar hanibal@lifegix.nl.");
        setStatus("rust");
        return;
      }
      setStatus("klaar");
      setBericht("");
    } catch {
      setFout("Geen verbinding. Probeer het zo nog eens.");
      setStatus("rust");
    }
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <h3 className="text-white font-semibold mb-1">{titel}</h3>
      <p className="text-white/50 text-sm leading-relaxed mb-4">{uitleg}</p>
      {status === "klaar" ? (
        <p className="text-emerald-300 text-sm">Ontvangen. Ik reageer zo snel mogelijk, uiterlijk binnen 24 uur, op je e-mailadres.</p>
      ) : (
        <form onSubmit={verstuur} className="space-y-3">
          {fout && (
            <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {fout}
            </p>
          )}
          {metTekst && (
            <textarea
              value={bericht}
              onChange={(e) => setBericht(e.target.value)}
              rows={4}
              maxLength={2000}
              required
              aria-label="Wat wil je aangepast hebben?"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-violet-500/60 text-sm"
              placeholder="Bijvoorbeeld: nieuwe openingstijden of een andere foto op de homepage"
            />
          )}
          <button
            type="submit"
            disabled={status === "bezig"}
            className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white text-sm font-semibold transition-colors"
          >
            {status === "bezig" ? "Bezig…" : knop}
          </button>
        </form>
      )}
    </section>
  );
}
