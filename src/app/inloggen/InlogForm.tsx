"use client";

import { useState } from "react";

export default function InlogForm() {
  const [stap, setStap] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");

  async function post(url: string, body: unknown) {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    return { ok: res.ok && data.ok === true, fout: data.error };
  }

  async function vraagCode(e: React.FormEvent) {
    e.preventDefault();
    setBezig(true);
    setFout("");
    try {
      const r = await post("/api/inloggen/code", { email });
      if (!r.ok) setFout(r.fout ?? "Er ging iets mis. Probeer het zo nog eens.");
      else setStap("code");
    } catch {
      setFout("Geen verbinding. Probeer het zo nog eens.");
    }
    setBezig(false);
  }

  async function logIn(e: React.FormEvent) {
    e.preventDefault();
    setBezig(true);
    setFout("");
    try {
      const r = await post("/api/inloggen/verifieer", { email, code });
      if (r.ok) {
        window.location.assign("/mijn-lifegix");
        return;
      }
      setFout(r.fout ?? "Inloggen is niet gelukt.");
    } catch {
      setFout("Geen verbinding. Probeer het zo nog eens.");
    }
    setBezig(false);
  }

  const veld =
    "w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-violet-500/60";
  const knop =
    "w-full px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white text-sm font-semibold transition-colors";

  return (
    <div>
      {fout && (
        <p role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {fout}
        </p>
      )}
      {stap === "email" ? (
        <form onSubmit={vraagCode} className="space-y-4">
          <label className="block text-sm text-white/70" htmlFor="email">
            Je e-mailadres (dat je bij je bestelling gebruikte)
          </label>
          <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={veld} placeholder="naam@bedrijf.nl" />
          <button type="submit" disabled={bezig} className={knop}>
            {bezig ? "Bezig…" : "Stuur me een inlogcode"}
          </button>
        </form>
      ) : (
        <form onSubmit={logIn} className="space-y-4">
          <p className="text-sm text-white/70 leading-relaxed">
            Als dit adres bij ons bekend is, hebben we een code gemaakt en gemaild naar <strong className="text-white">{email}</strong>. Kijk ook in je spam. De code is ongeveer 10 minuten geldig.
          </p>
          <label className="block text-sm text-white/70" htmlFor="code">Inlogcode</label>
          <input
            id="code"
            required
            autoComplete="one-time-code"
            autoCapitalize="characters"
            spellCheck={false}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className={`${veld} text-center text-xl tracking-[0.3em] uppercase`}
            placeholder="ABCD-EFGH"
          />
          <button type="submit" disabled={bezig} className={knop}>
            {bezig ? "Bezig…" : "Inloggen"}
          </button>
          <button
            type="button"
            onClick={() => { setStap("email"); setCode(""); setFout(""); }}
            className="w-full text-sm text-white/50 hover:text-white transition-colors"
          >
            Ander e-mailadres of nieuwe code
          </button>
        </form>
      )}
    </div>
  );
}
