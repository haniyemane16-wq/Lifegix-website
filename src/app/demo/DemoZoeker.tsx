"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Nieuwe (klant)demo toevoegen: één entry hieraan toevoegen.
// Interne demo's krijgen een href (/demo/<slug>); externe demo's (losse Vercel-projecten) een url.
const demos = [
  {
    url: "https://autoservice-vanderwiel.vercel.app",
    label: "Auto",
    naam: "Autoservice Dorpsbrug",
    foto: "/demo/portfolio/vanderwiel.jpg",
    tekst: "Garagewebsite met diensten, openingstijden en contact.",
    accent: "#d97706",
    zoekwoorden: "auto garage apk onderhoud schadeherstel dorpsbrug warnsveld",
  },
  {
    url: "https://jh-autoservice-demo.vercel.app",
    label: "Auto",
    naam: "Garage Veldzicht",
    foto: "/demo/portfolio/jh.jpg",
    tekst: "Garagewebsite met diensten, openingstijden en contact.",
    accent: "#2563eb",
    zoekwoorden: "auto garage apk onderhoud veldzicht eefde",
  },
  {
    url: "https://jh-demo-nieuw.vercel.app",
    label: "Auto",
    naam: "Garage Veldzicht, nieuwe stijl",
    foto: "/demo/portfolio/jh-nieuw.jpg",
    tekst: "Tweede ontwerp voor Garage Veldzicht, in een andere stijl.",
    accent: "#2563eb",
    zoekwoorden: "auto garage apk onderhoud veldzicht eefde",
  },
  {
    url: "https://brasserie-de-linde.vercel.app",
    label: "Horeca",
    naam: "Brasserie De Linde",
    foto: "/demo/portfolio/linde.jpg",
    tekst: "Brasseriewebsite met menukaart en reserveren.",
    accent: "#b0413e",
    zoekwoorden: "restaurant brasserie eten reserveren linde",
  },
  {
    url: "https://autofixpro-lac.vercel.app",
    label: "Auto",
    naam: "AutoFixPro",
    foto: "/demo/portfolio/autofix.jpg",
    tekst: "Garagewebsite met diensten en online afspraak maken.",
    accent: "#16a34a",
    zoekwoorden: "auto garage apk onderhoud autofix",
  },
  {
    href: "/demo/horeca",
    label: "Horeca",
    naam: "Restaurant De Waag",
    foto: "/demo/portfolio/waag.jpg",
    tekst: "Restaurantwebsite met menukaart en online reserveren.",
    accent: "#c0392b",
    zoekwoorden: "restaurant eten reserveren cafe waag zutphen",
  },
  {
    href: "/demo/zorg",
    label: "Zorg",
    naam: "FysioFit Zutphen",
    foto: "/demo/portfolio/fysio.jpg",
    tekst: "Praktijkwebsite met behandelingen, team en afspraak maken.",
    accent: "#1d6fa4",
    zoekwoorden: "fysio fysiotherapie praktijk zorg fysiofit zutphen",
  },
  {
    href: "/demo/diensten",
    label: "Diensten",
    naam: "Barbershop Yazan",
    foto: "/demo/portfolio/yazan.jpg",
    tekst: "Barbershopwebsite met prijslijst en afspraak maken.",
    accent: "#c9a84c",
    zoekwoorden: "kapper barbershop knippen baard yazan zutphen",
  },
  {
    href: "/demo/kapsalon",
    label: "Diensten",
    naam: "Kapsalon Mirte",
    foto: "/demo/portfolio/kapsalon.jpg",
    tekst: "Kapperswebsite met diensten, prijzen, FAQ-chatbot en contact.",
    accent: "#e0a58c",
    zoekwoorden: "kapper kapsalon knippen kleuren mirte warnsveld",
  },
];

export default function DemoZoeker() {
  const [zoek, setZoek] = useState("");

  const term = zoek.trim().toLowerCase();
  const resultaten = term
    ? demos.filter((d) => `${d.naam} ${d.label} ${d.zoekwoorden}`.toLowerCase().includes(term))
    : demos;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Zoekbalk */}
      <div className="relative max-w-md mx-auto mb-10">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 pointer-events-none"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        <input
          type="search"
          value={zoek}
          onChange={(e) => setZoek(e.target.value)}
          placeholder="Zoek op bedrijfsnaam of branche…"
          className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.07] transition-colors"
        />
      </div>

      {/* Resultaten */}
      {resultaten.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-3">
          {resultaten.map((demo) => {
            const kaartClass =
              "group rounded-2xl border border-white/10 bg-white/5 overflow-hidden flex flex-col hover:border-violet-500/50 hover:bg-white/[0.07] transition-colors";
            const inhoud = (
              <>
                <div className="relative overflow-hidden bg-black/40" style={{ borderBottom: `1px solid ${demo.accent}33` }}>
                  <Image
                    src={demo.foto}
                    alt={`Voorbeeldwebsite ${demo.naam}`}
                    width={800}
                    height={438}
                    className="w-full h-auto group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <p className="text-xs font-medium tracking-widest uppercase text-white/40">{demo.label}</p>
                  <h2 className="text-lg font-bold">{demo.naam}</h2>
                  <p className="text-sm text-white/60 flex-1">{demo.tekst}</p>
                  <span className="text-sm font-medium text-violet-400 group-hover:text-violet-300 transition-colors">
                    Bekijk demo →
                  </span>
                </div>
              </>
            );
            return "url" in demo && demo.url ? (
              <a key={demo.url} href={demo.url} target="_blank" rel="noopener noreferrer" className={kaartClass}>
                {inhoud}
              </a>
            ) : (
              <Link key={demo.href} href={demo.href ?? "/demo"} className={kaartClass}>
                {inhoud}
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="text-center rounded-2xl border border-white/10 bg-white/5 py-14 px-8">
          <h2 className="text-xl font-bold mb-2">Nog geen demo voor &ldquo;{zoek.trim()}&rdquo;</h2>
          <p className="text-white/60 mb-6 max-w-md mx-auto">
            Bel of mail even, dan maak ik binnen een paar dagen een demo voor jouw bedrijf. Gratis en vrijblijvend.
          </p>
          <a href="tel:+31854005545" className="inline-block px-6 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 font-semibold text-sm transition-colors purple-glow">
            Bel 085 - 400 55 45
          </a>
        </div>
      )}
    </div>
  );
}
