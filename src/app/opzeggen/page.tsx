import type { Metadata } from "next";
import Link from "next/link";
import createMollieClient from "@mollie/api-client";
import { verifyOpzegToken } from "@/lib/opzegToken";
import { lopendeAbonnementen, formatDatum, formatBedrag, type AbonnementenApi, type LopendAbonnement } from "@/lib/opzeggen";
import OpzegForm from "./OpzegForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Abonnement opzeggen",
  robots: { index: false, follow: false },
};

function Kader({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-lg">
        <h1 className="text-3xl font-bold mb-6">Abonnement opzeggen</h1>
        {children}
        <p className="mt-8 text-white/40 text-sm">
          Hulp nodig? Mail naar{" "}
          <a href="mailto:hanibal@lifegix.nl" className="text-violet-400 hover:underline">hanibal@lifegix.nl</a>.{" "}
          <Link href="/" className="text-violet-400 hover:underline">Terug naar lifegix.nl</Link>
        </p>
      </div>
    </main>
  );
}

export default async function OpzeggenPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const token = typeof sp.token === "string" ? sp.token : "";
  const payload = token ? verifyOpzegToken(token) : null;

  if (!payload) {
    return (
      <Kader>
        <p className="text-white/60 leading-relaxed">
          Deze link is ongeldig of verlopen. Stuur een mail naar hanibal@lifegix.nl om je abonnement op te zeggen.
        </p>
      </Kader>
    );
  }

  let abonnementen: LopendAbonnement[] = [];
  try {
    const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });
    abonnementen = await lopendeAbonnementen(mollie.customerSubscriptions as unknown as AbonnementenApi, payload.c);
  } catch (err) {
    console.error("Abonnementen ophalen mislukt:", err);
    return (
      <Kader>
        <p className="text-white/60 leading-relaxed">
          Ik kan je abonnement nu niet ophalen. Probeer het later nog eens, of mail naar hanibal@lifegix.nl.
        </p>
      </Kader>
    );
  }

  if (abonnementen.length === 0) {
    return (
      <Kader>
        <p className="text-white/60 leading-relaxed">
          Er loopt op dit moment geen abonnement. Misschien heb je al opgezegd, of je abonnement start pas na de oplevering van je website. Wil je toch iets regelen, mail dan naar hanibal@lifegix.nl.
        </p>
      </Kader>
    );
  }

  const eindTekst = formatDatum(abonnementen[0].eindDatum);

  return (
    <Kader>
      <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        {abonnementen.map((s) => (
          <p key={s.id} className="text-white/80">
            {s.omschrijving}
            {s.bedragPerMaand ? <span className="text-white/50"> · {formatBedrag(s.bedragPerMaand)} per maand</span> : null}
          </p>
        ))}
        <p className="mt-3 text-sm text-white/50">
          Als je opzegt, loopt je abonnement door tot {eindTekst}. Tot die datum blijft je website online en kun je aanpassingen vragen.
        </p>
      </div>
      <OpzegForm token={token} eindTekst={eindTekst} />
    </Kader>
  );
}
