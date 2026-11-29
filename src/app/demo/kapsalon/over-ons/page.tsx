import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "Over ons" };

export default function OverOnsPage() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[#e0a58c] mb-4">De salon</p>
          <h1 className="font-serif text-4xl text-[#f3e9e4]">Over Kapsalon Davines</h1>
        </div>

        <div className="relative aspect-[4/3] rounded-md overflow-hidden mb-12">
          <Image
            src="/demo/kapsalon/over-ons.jpg"
            alt="Kapster van Kapsalon Davines verzorgt het haar van een klant"
            fill
            sizes="(min-width: 640px) 672px, 90vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-5 text-[#f3e9e4]/70 leading-relaxed">
          <p>
            Kapsalon Davines is een zelfstandige kapperszaak in Warnsveld. Je kunt
            bij ons terecht voor knippen, kleuren en stylen. Dames, heren en
            kinderen zijn welkom.
          </p>
          <p>
            We gebruiken professionele haarverzorgingsproducten. Wil je thuis
            hetzelfde resultaat houden, vraag dan welk product bij je haar past.
          </p>
          <p>
            De salon zit in winkelcentrum Dreiumme, op nummer 11-13. Parkeren is
            gratis voor de deur. Een afspraak is verplicht, bel dus even vooraf.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-3 gap-px bg-[#e0a58c]/10 rounded-md overflow-hidden">
          {[
            { label: "Voor", waarde: "Dames, heren & kinderen" },
            { label: "Locatie", waarde: "Winkelcentrum Dreiumme" },
            { label: "Parkeren", waarde: "Gratis voor de deur" },
          ].map((item) => (
            <div key={item.label} className="bg-[#1b1113] p-6 text-center flex flex-col gap-1.5">
              <span className="text-xs tracking-widest uppercase text-[#e0a58c]/70">{item.label}</span>
              <span className="text-sm text-[#f3e9e4]/70">{item.waarde}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
