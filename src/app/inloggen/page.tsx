import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { leesSessieToken, SESSIE_COOKIE } from "@/lib/sessie";
import InlogForm from "./InlogForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Inloggen",
  robots: { index: false, follow: false },
};

export default async function InloggenPage() {
  const jar = await cookies();
  if (leesSessieToken(jar.get(SESSIE_COOKIE)?.value)) redirect("/mijn-lifegix");

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-2">Inloggen</h1>
        <p className="text-white/50 mb-8 leading-relaxed">
          Bekijk je abonnement, vraag een aanpassing aan of zeg op. Je krijgt een code per mail, een wachtwoord is niet nodig.
        </p>
        <InlogForm />
        <p className="mt-8 text-white/40 text-sm">
          Nog geen klant? Of lukt het niet? Mail naar{" "}
          <a href="mailto:hanibal@lifegix.nl" className="text-violet-400 hover:underline">hanibal@lifegix.nl</a>.{" "}
          <Link href="/" className="text-violet-400 hover:underline">Terug naar lifegix.nl</Link>
        </p>
      </div>
    </main>
  );
}
