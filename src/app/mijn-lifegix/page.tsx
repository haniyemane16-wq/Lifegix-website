import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import createMollieClient from "@mollie/api-client";
import { leesSessieToken, SESSIE_COOKIE } from "@/lib/sessie";
import { lopendeAbonnementen, formatDatum, formatBedrag, type AbonnementenApi, type LopendAbonnement } from "@/lib/opzeggen";
import { leesMetadata, dagenTot } from "@/lib/klanten";
import OpzegForm from "./OpzegForm";
import AanvraagForm from "./AanvraagForm";
import UitlogKnop from "./UitlogKnop";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mijn Lifegix",
  robots: { index: false, follow: false },
};

function Kader({ naam, children }: { naam?: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white px-6 py-12">
      <div className="mx-auto w-full max-w-xl">
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="text-xl font-bold tracking-tight">
            <span className="text-white">Life</span><span className="text-violet-400">gix</span>
          </Link>
          <UitlogKnop />
        </div>
        <h1 className="text-3xl font-bold mb-1">Mijn Lifegix</h1>
        {naam ? <p className="text-white/50 mb-8">Ingelogd als {naam}</p> : <div className="mb-8" />}
        {children}
        <p className="mt-10 text-white/40 text-sm">
          Hulp nodig? Mail naar{" "}
          <a href="mailto:hanibal@lifegix.nl" className="text-violet-400 hover:underline">hanibal@lifegix.nl</a>.
        </p>
      </div>
    </main>
  );
}

function Blok({ children }: { children: React.ReactNode }) {
  return <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">{children}</div>;
}

export default async function MijnLifegixPage() {
  const jar = await cookies();
  const sessie = leesSessieToken(jar.get(SESSIE_COOKIE)?.value);
  if (!sessie) redirect("/inloggen");

  let naam = "";
  let abonnementen: LopendAbonnement[] = [];
  let opzegEind: string | null = null;
  try {
    const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });
    const klant = await mollie.customers.get(sessie.c);
    naam = klant.name ?? klant.email ?? "";
    abonnementen = await lopendeAbonnementen(mollie.customerSubscriptions as unknown as AbonnementenApi, sessie.c);
    const e = leesMetadata(klant.metadata).opzegEind;
    opzegEind = typeof e === "string" ? e : null;
  } catch (err) {
    console.error("Mijn Lifegix laden mislukt:", err);
    return (
      <Kader>
        <p className="text-white/60 leading-relaxed">
          Ik kan je gegevens nu niet ophalen. Probeer het later nog eens, of mail naar hanibal@lifegix.nl.
        </p>
      </Kader>
    );
  }

  const lopend = abonnementen.length > 0;
  const dagen = opzegEind ? dagenTot(opzegEind) : 0;
  const opgezegdNog = !lopend && opzegEind !== null && dagen > 0;
  const beeindigd = !lopend && opzegEind !== null && dagen === 0;

  return (
    <Kader naam={naam}>
      {lopend && (
        <>
          <Blok>
            <p className="text-xs uppercase tracking-widest text-emerald-400 mb-2">Actief</p>
            {abonnementen.map((s) => (
              <p key={s.id} className="text-white/90">
                {s.omschrijving}
                {s.bedragPerMaand ? <span className="text-white/50"> · {formatBedrag(s.bedragPerMaand)} per maand</span> : null}
              </p>
            ))}
            <p className="mt-3 text-sm text-white/50">Eerstvolgende afschrijving: {formatDatum(abonnementen[0].eindDatum)}.</p>
          </Blok>
          <div className="mb-6"><OpzegForm eindTekst={formatDatum(abonnementen[0].eindDatum)} /></div>
        </>
      )}

      {opgezegdNog && opzegEind && (
        <>
          <Blok>
            <p className="text-xs uppercase tracking-widest text-amber-400 mb-2">Opgezegd</p>
            <p className="text-2xl font-bold">
              Je website gaat offline over {dagen} {dagen === 1 ? "dag" : "dagen"}
            </p>
            <p className="mt-2 text-sm text-white/50">
              Op {formatDatum(opzegEind)} stopt de hosting. Tot die datum kun je gewoon aanpassingen vragen.
            </p>
          </Blok>
          <div className="mb-6">
            <AanvraagForm
              soort="blijven"
              titel="Bedenk je je?"
              uitleg="Laat het me weten, dan zet ik je abonnement weer aan zodat je website online blijft."
              knop="Ik wil toch blijven"
              metTekst={false}
            />
          </div>
        </>
      )}

      {beeindigd && opzegEind && (
        <Blok>
          <p className="text-xs uppercase tracking-widest text-white/40 mb-2">Beëindigd</p>
          <p className="text-white/80">Je abonnement is beëindigd op {formatDatum(opzegEind)}. Wil je weer starten? Mail dan naar hanibal@lifegix.nl.</p>
        </Blok>
      )}

      {!lopend && opzegEind === null && (
        <Blok>
          <p className="text-xs uppercase tracking-widest text-white/40 mb-2">Nog niet gestart</p>
          <p className="text-white/80">
            Je maandelijkse abonnement start 1 maand na de oplevering van je website. Zodra het loopt, zie je het hier.
          </p>
        </Blok>
      )}

      {!beeindigd && (
        <div className="space-y-6">
          <AanvraagForm
            soort="aanpassing"
            titel="Aanpassing aanvragen"
            uitleg="Wil je iets aangepast hebben aan je website? Beschrijf het kort. Aanpassingen binnen je pakket zijn inbegrepen."
            knop="Verstuur aanvraag"
            metTekst
          />
          <AanvraagForm
            soort="bronbestanden"
            titel="Bronbestanden aanvragen"
            uitleg="Wil je de bestanden van je website hebben, bijvoorbeeld om hem elders te laten hosten? Vraag ze hier aan."
            knop="Vraag bronbestanden aan"
            metTekst={false}
          />
        </div>
      )}
    </Kader>
  );
}
