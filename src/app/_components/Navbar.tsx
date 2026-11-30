"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import LogoMark from "./LogoMark";

// Anker-links zijn absoluut (/#…) zodat ze ook vanaf subpagina's werken.
const navLinks = [
  { href: "/#diensten", label: "Diensten" },
  { href: "/#prijzen", label: "Prijzen" },
  { href: "/demo", label: "Demo's" },
  { href: "/waarom-lifegix", label: "Waarom LifeGix" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const prefetchBestellen = () => router.prefetch("/bestellen");
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0a0a0f]/95 sm:bg-[#0a0a0f]/80 sm:backdrop-blur-md [transform:translateZ(0)] [-webkit-backface-visibility:hidden]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight hover:opacity-80 transition-opacity">
          <LogoMark className="h-5 w-5" />
          <span><span className="text-white">Life</span><span className="text-violet-400">gix</span></span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white transition-colors">{l.label}</Link>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Link href="/inloggen" className="text-sm text-white/60 hover:text-white transition-colors px-2">
            Inloggen
          </Link>
          <Link href="/bestellen" onMouseEnter={prefetchBestellen} onTouchStart={prefetchBestellen} className="text-sm font-medium px-4 py-2 rounded-lg border border-violet-500/40 text-violet-300 hover:bg-violet-500/10 transition-colors">
            Bestellen
          </Link>
          <Link href="/#contact" className="text-sm font-medium px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 transition-colors">
            Gratis gesprek
          </Link>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8 focus:outline-none"
          aria-label="Menu openen"
        >
          <span className={`block h-0.5 w-6 bg-white/70 transition-transform duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white/70 transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white/70 transition-transform duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/5 bg-[#0a0a0f]/98 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm text-white/70 hover:text-white transition-colors py-1">
              {l.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
            <Link href="/inloggen" onClick={() => setOpen(false)} className="text-sm text-white/70 text-center py-1">
              Inloggen
            </Link>
            <Link href="/bestellen" onClick={() => setOpen(false)} className="text-sm font-medium px-4 py-2.5 rounded-lg border border-violet-500/40 text-violet-300 text-center">
              Bestellen
            </Link>
            <Link href="/#contact" onClick={() => setOpen(false)} className="text-sm font-medium px-4 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 transition-colors text-center">
              Gratis gesprek
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
