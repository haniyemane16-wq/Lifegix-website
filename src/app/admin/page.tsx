"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const LINKS = [
  { label: "Overzichtskaart", url: "https://claude.ai/artifact/1uaKrSpbSnkGqHKVQTcbNG", icon: "🗺️", desc: "Kaart van alles wat we gebruiken" },
  { label: "n8n Dashboard", url: "https://hanibal-agent.app.n8n.cloud", icon: "⚡", desc: "Workflows & automatisering" },
  { label: "Resend", url: "https://resend.com/emails", icon: "✉️", desc: "Verstuurde e-mails" },
  { label: "Mollie", url: "https://my.mollie.com/dashboard", icon: "💳", desc: "Betalingen & orders" },
  { label: "Vercel", url: "https://vercel.com/dashboard", icon: "▲", desc: "Deployments & logs" },
  { label: "GitHub", url: "https://github.com/haniyemane16-wq/Lifegix-website", icon: "🐙", desc: "Code repository" },
];

const ENV_VARS = [
  { key: "RESEND_API_KEY", desc: "E-mails versturen via Resend", docs: "https://resend.com/api-keys" },
  { key: "MOLLIE_API_KEY", desc: "Betalingen aanmaken via Mollie", docs: "https://my.mollie.com/dashboard/developers/api-keys" },
  { key: "INTAKE_TOKEN_SECRET", desc: "Token signing voor intake links (willekeurige string, min. 32 tekens)", docs: null },
  { key: "NEXT_PUBLIC_BASE_URL", desc: "Basis URL (bijv. https://lifegix.nl)", docs: null },
  { key: "ADMIN_KEY", desc: "Wachtwoord voor dit admin paneel", docs: null },
];

const FLOW_STEPS = [
  { nr: "01", title: "Klant vult contactformulier in", desc: "Op lifegix.nl/#contact" },
  { nr: "02", title: "Auto-reply met intake link", desc: "Klant ontvangt direct een e-mail met link naar het projectformulier" },
  { nr: "03", title: "Klant vult intake in", desc: "Op lifegix.nl/intake?token=... (7 dagen geldig)" },
  { nr: "04", title: "Automatische offerte verstuurd", desc: "Klant ontvangt meteen een gepersonaliseerde offerte per e-mail" },
  { nr: "05", title: "Jij ontvangt de volledige brief", desc: "Met alle projectdetails en de offerte die verstuurd is" },
  { nr: "06", title: "Klant bestelt via /bestellen", desc: "Betaling via Mollie, bevestiging via webhook" },
];

function ReviewMailForm({ adminKey }: { adminKey: string }) {
  const [naam, setNaam] = useState("");
  const [email, setEmail] = useState("");
  const [pakket, setPakket] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function verstuur() {
    if (!email || !naam) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/review-mail", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
        body: JSON.stringify({ naam, email, pakket }),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) { setNaam(""); setEmail(""); setPakket(""); }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section>
      <h2 className="text-lg font-semibold text-white mb-1">Review-mail versturen ⭐</h2>
      <p className="text-white/40 text-sm mb-4">Stuur dit als de website van de klant live is. Ze krijgen een mail met een link naar jouw Google review pagina.</p>
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <div className="grid sm:grid-cols-3 gap-3">
          <div>
            <label className="text-xs text-white/40 mb-1 block">Naam klant</label>
            <input value={naam} onChange={e => setNaam(e.target.value)} placeholder="bijv. Jan de Vries"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50" />
          </div>
          <div>
            <label className="text-xs text-white/40 mb-1 block">E-mailadres klant</label>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="klant@email.nl" type="email"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50" />
          </div>
          <div>
            <label className="text-xs text-white/40 mb-1 block">Pakket (optioneel)</label>
            <input value={pakket} onChange={e => setPakket(e.target.value)} placeholder="bijv. Website Starter"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={verstuur} disabled={status === "sending" || !email || !naam}
            className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors">
            {status === "sending" ? "Versturen..." : "⭐ Stuur review-mail"}
          </button>
          {status === "sent" && <p className="text-green-400 text-sm">✅ Mail verstuurd!</p>}
          {status === "error" && <p className="text-red-400 text-sm">❌ Er ging iets mis. Probeer opnieuw.</p>}
        </div>
      </div>
    </section>
  );
}

function ActivateSubscriptionForm({ adminKey }: { adminKey: string }) {
  const [customerId, setCustomerId] = useState("");
  const [bedrag, setBedrag] = useState("");
  const [beschrijving, setBeschrijving] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [result, setResult] = useState("");

  async function activeer() {
    if (!customerId || !bedrag) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/admin/activate-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
        body: JSON.stringify({ customerId, bedrag, beschrijving }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("sent");
        const mailTekst = data.mailVerstuurd ? `Bevestigingsmail verstuurd naar ${data.klantEmail}.` : "Let op: bevestigingsmail NIET verstuurd.";
        const notionTekst = data.notionBijgewerkt ? "Notion staat op Live." : "Let op: Notion niet bijgewerkt.";
        setResult(`Abonnement ${data.subscriptionId} start op ${data.startDate}. ${mailTekst} ${notionTekst}`);
        setCustomerId(""); setBedrag(""); setBeschrijving("");
      } else {
        setStatus("error");
        setResult(data.error || "Onbekende fout");
      }
    } catch {
      setStatus("error");
      setResult("Netwerkfout");
    }
  }

  return (
    <section>
      <h2 className="text-lg font-semibold text-white mb-1">Abonnement activeren 🔄</h2>
      <p className="text-white/40 text-sm mb-4">Activeer het maandabonnement nadat de website is opgeleverd. Eerste incasso start 1 maand na activatie.</p>
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <div className="grid sm:grid-cols-3 gap-3">
          <div>
            <label className="text-xs text-white/40 mb-1 block">Mollie klant ID</label>
            <input value={customerId} onChange={e => setCustomerId(e.target.value)} placeholder="cst_..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50" />
          </div>
          <div>
            <label className="text-xs text-white/40 mb-1 block">Bedrag per maand (€)</label>
            <input value={bedrag} onChange={e => setBedrag(e.target.value)} placeholder="25.00" type="number" step="0.01"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50" />
          </div>
          <div>
            <label className="text-xs text-white/40 mb-1 block">Beschrijving (optioneel)</label>
            <input value={beschrijving} onChange={e => setBeschrijving(e.target.value)} placeholder="Website Visitekaartje"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={activeer} disabled={status === "sending" || !customerId || !bedrag}
            className="px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors">
            {status === "sending" ? "Activeren..." : "🔄 Activeer abonnement"}
          </button>
          {status === "sent" && <p className="text-green-400 text-sm">✅ {result}</p>}
          {status === "error" && <p className="text-red-400 text-sm">❌ {result}</p>}
        </div>
      </div>
    </section>
  );
}

type MollieKlant = {
  customerId: string;
  name: string | null;
  email: string | null;
  subscriptions: {
    id: string;
    status: string;
    amount: { value: string; currency: string };
    interval: string;
    description: string;
  }[];
};

function AbonnementenBeheren({ adminKey }: { adminKey: string }) {
  const [klanten, setKlanten] = useState<MollieKlant[] | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  // Set i.p.v. één string, zodat meerdere knoppen tegelijk hun eigen laadstatus
  // kunnen tonen als je snel achter elkaar meerdere abonnementen stopt.
  const [stoppend, setStoppend] = useState<Set<string>>(new Set());
  const [melding, setMelding] = useState("");

  async function ophalen() {
    setStatus("loading");
    setMelding("");
    try {
      const res = await fetch("/api/debug/subscriptions", { headers: { "x-admin-key": adminKey } });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Onbekende fout");
      // Toon alleen abonnementen die nog daadwerkelijk gestopt kunnen worden — een
      // al gestopt/afgerond abonnement heeft hier niks meer te zoeken (voorkomt een
      // verwarrende "Stop"-knop op iets wat al gestopt is).
      const metAlleenStopbare = (data.customers as MollieKlant[]).map((k) => ({
        ...k,
        subscriptions: k.subscriptions.filter((s) => s.status !== "canceled" && s.status !== "completed"),
      })).filter((k) => k.subscriptions.length > 0);
      setKlanten(metAlleenStopbare);
      setStatus("idle");
    } catch (err) {
      setStatus("error");
      setMelding(err instanceof Error ? err.message : "Netwerkfout");
    }
  }

  async function stopAbonnement(customerId: string, subscriptionId: string) {
    setStoppend((prev) => new Set(prev).add(subscriptionId));
    try {
      const res = await fetch(`/api/debug/subscriptions?customerId=${customerId}&subscriptionId=${subscriptionId}`, {
        method: "DELETE",
        headers: { "x-admin-key": adminKey },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Onbekende fout");
      // Ververs de lijst zodat het gestopte abonnement verdwijnt
      await ophalen();
    } catch (err) {
      setMelding(err instanceof Error ? err.message : "Stoppen mislukt");
    } finally {
      setStoppend((prev) => {
        const next = new Set(prev);
        next.delete(subscriptionId);
        return next;
      });
    }
  }

  return (
    <section>
      <h2 className="text-lg font-semibold text-white mb-1">Abonnementen beheren ⏹️</h2>
      <p className="text-white/40 text-sm mb-4">Bekijk alle actieve Mollie-abonnementen (incl. testabonnementen) en stop ze met één klik.</p>
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <button onClick={ophalen} disabled={status === "loading"}
          className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors">
          {status === "loading" ? "Ophalen..." : "🔄 Ophalen abonnementen"}
        </button>
        {melding && <p className="text-red-400 text-sm">❌ {melding}</p>}

        {klanten !== null && (
          klanten.length === 0 ? (
            <p className="text-white/40 text-sm">Geen actieve abonnementen gevonden.</p>
          ) : (
            <div className="space-y-3">
              {klanten.map((k) => (
                <div key={k.customerId} className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <p className="text-sm font-semibold text-white">{k.name || "(geen naam)"} <span className="text-white/30 font-normal">— {k.email}</span></p>
                  <p className="text-xs text-white/30 font-mono mb-2">{k.customerId}</p>
                  {k.subscriptions.map((s) => (
                    <div key={s.id} className="flex items-center justify-between gap-3 py-2 border-t border-white/5 first:border-t-0">
                      <div>
                        <p className="text-sm text-white/70">{s.description} — €{s.amount.value}/{s.interval}</p>
                        <p className="text-xs text-white/30">{s.status} · {s.id}</p>
                      </div>
                      <button onClick={() => stopAbonnement(k.customerId, s.id)} disabled={stoppend.has(s.id)}
                        className="px-4 py-2 rounded-lg bg-red-600/80 hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors flex-shrink-0">
                        {stoppend.has(s.id) ? "Stoppen..." : "⏹️ Stop"}
                      </button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </section>
  );
}


type KlantGevonden = {
  mollie: { id: string; naam: string; lopendeAbonnementen: number }[];
  notion: { id: string; titel: string }[];
  moneybird: { id: string; naam: string; facturen: number }[];
  fouten: { systeem: string; melding: string }[];
};
type KlantResultaat = { systeem: string; omschrijving: string; uitkomst: "verwijderd" | "overgeslagen" | "fout"; toelichting: string };

function KlantVerwijderen({ adminKey }: { adminKey: string }) {
  const [email, setEmail] = useState("");
  const [gevonden, setGevonden] = useState<KlantGevonden | null>(null);
  const [bevestiging, setBevestiging] = useState("");
  const [resultaat, setResultaat] = useState<KlantResultaat[] | null>(null);
  const [bezig, setBezig] = useState<"" | "zoeken" | "verwijderen">("");
  const [fout, setFout] = useState("");

  async function aanroepen(extra: Record<string, string>) {
    const res = await fetch("/api/admin/klant-verwijderen", {
      method: "POST",
      headers: { "x-admin-key": adminKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), ...extra }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Onbekende fout");
    return data;
  }

  async function zoek() {
    setBezig("zoeken"); setFout(""); setResultaat(null); setGevonden(null); setBevestiging("");
    try {
      const data = await aanroepen({});
      setGevonden(data.gevonden);
    } catch (err) {
      setFout(err instanceof Error ? err.message : "Netwerkfout");
    } finally {
      setBezig("");
    }
  }

  async function verwijder() {
    setBezig("verwijderen"); setFout("");
    try {
      const data = await aanroepen({ bevestiging });
      setResultaat(data.resultaat);
      setGevonden(null);
    } catch (err) {
      setFout(err instanceof Error ? err.message : "Netwerkfout");
    } finally {
      setBezig("");
    }
  }

  const aantal = gevonden ? gevonden.mollie.length + gevonden.notion.length + gevonden.moneybird.length : 0;
  const bevestigd = bevestiging.trim().toLowerCase() === email.trim().toLowerCase() && email.trim() !== "";

  return (
    <section>
      <h2 className="text-lg font-semibold text-white mb-1">Klant volledig verwijderen</h2>
      <p className="text-white/40 text-sm mb-4">
        Haalt een klant op e-mailadres uit Mollie, Notion en Moneybird. Je ziet eerst wat er gevonden wordt, en er wordt pas
        iets verwijderd nadat je het adres nog eens hebt overgetypt.
      </p>
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setGevonden(null); setResultaat(null); }}
            placeholder="E-mailadres van de klant"
            className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500/50" />
          <button onClick={zoek} disabled={!email.trim() || bezig !== ""}
            className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors">
            {bezig === "zoeken" ? "Zoeken..." : "Zoek klant"}
          </button>
        </div>
        {fout && <p className="text-red-400 text-sm">{fout}</p>}

        {gevonden && (
          <div className="space-y-4">
            {gevonden.fouten.map((f) => (
              <p key={f.systeem} className="text-amber-400 text-sm">{f.systeem}: zoeken lukte niet ({f.melding}). Daar wordt niets verwijderd.</p>
            ))}
            {aantal === 0 ? (
              <p className="text-white/50 text-sm">Niets gevonden voor dit adres.</p>
            ) : (
              <>
                <div className="space-y-3 text-sm">
                  {gevonden.mollie.map((k) => (
                    <p key={k.id} className="text-white/70"><b className="text-white">Mollie:</b> {k.naam} <span className="font-mono text-white/30">{k.id}</span>
                      {k.lopendeAbonnementen > 0 && <span className="text-amber-400"> · {k.lopendeAbonnementen} lopend abonnement wordt gestopt</span>}</p>
                  ))}
                  {gevonden.notion.map((r) => (
                    <p key={r.id} className="text-white/70"><b className="text-white">Notion:</b> {r.titel || "(zonder naam)"} <span className="text-white/30">(naar de prullenbak)</span></p>
                  ))}
                  {gevonden.moneybird.map((c) => (
                    <p key={c.id} className="text-white/70"><b className="text-white">Moneybird:</b> {c.naam}
                      {c.facturen > 0
                        ? <span className="text-amber-400"> · {c.facturen} factuur/facturen: moet 7 jaar bewaard blijven, blijft staan</span>
                        : <span className="text-white/30"> (contact wordt verwijderd)</span>}</p>
                  ))}
                </div>
                <p className="text-white/40 text-xs">Mollie bewaart betalingen die al gedaan zijn. Dat kan niet worden verwijderd.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input type="email" value={bevestiging} onChange={(e) => setBevestiging(e.target.value)}
                    placeholder="Typ het e-mailadres over om te bevestigen"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-red-500/30 text-sm text-white placeholder-white/30 focus:outline-none focus:border-red-500/60" />
                  <button onClick={verwijder} disabled={!bevestigd || bezig !== ""}
                    className="px-5 py-2.5 rounded-xl bg-red-600/80 hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors">
                    {bezig === "verwijderen" ? "Verwijderen..." : "Alles verwijderen"}
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {resultaat && (
          <div className="space-y-2 text-sm">
            {resultaat.length === 0 && <p className="text-white/50">Er was niets om te verwijderen.</p>}
            {resultaat.map((r, i) => (
              <p key={i} className={r.uitkomst === "verwijderd" ? "text-emerald-400" : r.uitkomst === "overgeslagen" ? "text-amber-400" : "text-red-400"}>
                {r.systeem}: {r.omschrijving} ({r.uitkomst}). <span className="text-white/40">{r.toelichting}</span>
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function AdminInner() {
  const params = useSearchParams();
  const key = params.get("key");

  // De sleutel wordt server-side geverifieerd; hij staat NIET meer in deze
  // client-code. "checking" = bezig, true/false = uitslag.
  const [authorized, setAuthorized] = useState<boolean | "checking">(key ? "checking" : false);

  useEffect(() => {
    if (!key) return;
    let actief = true;
    fetch("/api/admin/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    })
      .then((r) => r.json())
      .then((d) => { if (actief) setAuthorized(d.ok === true); })
      .catch(() => { if (actief) setAuthorized(false); });
    return () => { actief = false; };
  }, [key]);

  if (authorized === "checking") {
    return (
      <main className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center px-6">
        <p className="text-white/40 text-sm">Toegang controleren…</p>
      </main>
    );
  }

  if (!authorized) {
    return (
      <main className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-6xl mb-6">🔒</p>
          <h1 className="text-2xl font-bold text-white mb-3">Geen toegang</h1>
          <p className="text-white/50 text-sm">Voeg <code className="bg-white/10 px-1 rounded">?key=JOUW_ADMIN_KEY</code> toe aan de URL.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-violet-600/8 blur-[140px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            <span className="text-white">Life</span><span className="text-violet-400">gix</span>
            <span className="ml-2 text-xs font-normal text-violet-400/60 border border-violet-500/20 px-2 py-0.5 rounded-full">Admin</span>
          </Link>
          <Link href="/" className="text-sm text-white/50 hover:text-white transition-colors">← Terug naar site</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 pt-32 pb-24 relative space-y-12">

        {/* Header */}
        <div>
          <p className="text-violet-400 text-sm font-medium tracking-widest uppercase mb-2">Controlepaneel</p>
          <h1 className="text-3xl font-bold text-white">Lifegix Admin</h1>
          <p className="mt-2 text-white/40 text-sm">Overzicht van je systeem, links en configuratie.</p>
        </div>

        {/* Snelkoppelingen */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4">Snelkoppelingen</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LINKS.map((l) => (
              <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-violet-500/40 hover:-translate-y-0.5 transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl">{l.icon}</span>
                  <span className="font-semibold text-white group-hover:text-violet-300 transition-colors">{l.label}</span>
                  <svg className="w-3 h-3 text-white/20 group-hover:text-violet-400 ml-auto transition-colors" fill="none" viewBox="0 0 14 14">
                    <path d="M2 12L12 2M12 2H6M12 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="text-xs text-white/40">{l.desc}</p>
              </a>
            ))}
            {/* De sleutel komt uit de URL van deze pagina en staat dus nooit in de code. */}
            <a href={`/bestellen?testkey=${encodeURIComponent(key ?? "")}`} target="_blank" rel="noopener noreferrer"
              className="group p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-violet-500/40 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xl">🧪</span>
                <span className="font-semibold text-white group-hover:text-violet-300 transition-colors">Testbestelling</span>
                <svg className="w-3 h-3 text-white/20 group-hover:text-violet-400 ml-auto transition-colors" fill="none" viewBox="0 0 14 14">
                  <path d="M2 12L12 2M12 2H6M12 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-xs text-white/40">Bestelflow doorlopen zonder echte betaling</p>
            </a>
            <a href="/admin/n8n-workflow.json" download="lifegix-n8n-workflow.json"
              className="group p-5 rounded-2xl bg-violet-950/30 border border-violet-500/20 hover:border-violet-500/50 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xl">📦</span>
                <span className="font-semibold text-violet-300">n8n Workflow</span>
                <svg className="w-3 h-3 text-violet-400/40 group-hover:text-violet-400 ml-auto transition-colors" fill="none" viewBox="0 0 14 14">
                  <path d="M7 1v8M4 6l3 3 3-3M2 11h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-xs text-violet-400/60">Download &amp; importeer in n8n</p>
            </a>
          </div>
        </section>

        {/* Automatiseringsflow */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4">Hoe werkt de automatisering?</h2>
          <div className="space-y-3">
            {FLOW_STEPS.map((s, i) => (
              <div key={s.nr} className="flex gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center text-xs font-bold text-violet-400 flex-shrink-0">
                  {s.nr}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{s.title}</p>
                  <p className="text-xs text-white/40 mt-0.5">{s.desc}</p>
                </div>
                {i < FLOW_STEPS.length - 1 && (
                  <div className="absolute" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Env vars checklist */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4">Omgevingsvariabelen</h2>
          <p className="text-white/40 text-sm mb-4">Stel deze in via <a href="https://vercel.com/dashboard" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:underline">Vercel → Settings → Environment Variables</a>.</p>
          <div className="space-y-3">
            {ENV_VARS.map((v) => (
              <div key={v.key} className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <code className="text-xs bg-violet-500/10 text-violet-300 px-2 py-1 rounded font-mono flex-shrink-0 mt-0.5">{v.key}</code>
                <div className="flex-1">
                  <p className="text-sm text-white/60">{v.desc}</p>
                </div>
                {v.docs && (
                  <a href={v.docs} target="_blank" rel="noopener noreferrer" className="text-xs text-violet-400/60 hover:text-violet-400 flex-shrink-0">docs →</a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Review mail */}
        <ReviewMailForm adminKey={key ?? ""} />

        {/* Abonnement activeren */}
        <ActivateSubscriptionForm adminKey={key ?? ""} />

        {/* Abonnementen beheren / stoppen */}
        <AbonnementenBeheren adminKey={key ?? ""} />

        <KlantVerwijderen adminKey={key ?? ""} />

        {/* n8n setup */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4">n8n Workflow instellen</h2>
          <ol className="space-y-3 text-sm text-white/60">
            {[
              'Download het workflow bestand via de knop hierboven ("n8n Workflow")',
              'Ga naar je n8n dashboard → "Add workflow" → "Import from file"',
              'Stel de webhook URL in als: https://lifegix.nl/api/intake (voor intake events)',
              'Activeer de workflow',
              'Test door het contactformulier in te vullen op lifegix.nl',
            ].map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

      </div>
    </main>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-violet-500/30 border-t-violet-500 animate-spin" />
      </main>
    }>
      <AdminInner />
    </Suspense>
  );
}
