import Image from "next/image";
import Link from "next/link";
import ZorgNavbarClient from "./ZorgNavbar";

export const metadata = {
  robots: { index: false, follow: false },
  title: "FysioFit Zutphen: fysiotherapie, afspraak binnen 2 dagen | Demo door LifeGix",
  description: "Fysiotherapiepraktijk FysioFit aan de Deventerweg in Zutphen. BIG-geregistreerd. Meestal binnen 2 werkdagen een eerste afspraak, geen verwijzing nodig.",
};

const C = {
  bg: "#ffffff", bgZacht: "#f0f7ff", bgGrijs: "#f8fafc",
  accent: "#1d6fa4", accentLicht: "#e8f4fd", accentMedium: "#3b90c8",
  tekst: "#0f172a", tekstMid: "#475569", tekstZacht: "#94a3b8",
  border: "#e2e8f0", groen: "#059669", groenLicht: "#ecfdf5",
};

export default function ZorgDemoPage() {
  return (
    <main style={{ background: C.bg, color: C.tekst, fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <ZorgNavbarClient />
      <Hero />
      <TrustBalk />
      <Behandelingen />
      <PraktijkFotos />
      <Vergoeding />
      <Team />
      <Reviews />
      <FAQSection />
      <Afspraak />
      <ZorgFooter />
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full text-xs pointer-events-none select-none"
        style={{ background: "#ffffff", color: "#374151", border: "1px solid #e5e7eb", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", whiteSpace: "nowrap" }}>
        Demo door <span style={{ color: "#7c3aed", fontWeight: 700 }}>Lifegix</span>, niet een echte website
      </div>
    </main>
  );
}

function Hero() {
  const kort = [
    { l: "Eerste afspraak", w: "Meestal binnen 2 werkdagen" },
    { l: "Verwijzing", w: "Niet nodig" },
    { l: "Tarief", w: "€47 per sessie" },
    { l: "Openingstijden", w: "Ma–Vr 08:00–18:00" },
  ];
  return (
    <section style={{ background: C.bgZacht }} className="py-16 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-medium mb-5" style={{ color: C.groen }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: C.groen }} />
            Nieuwe patiënten welkom
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6" style={{ color: C.tekst }}>
            Fysiotherapie aan de Deventerweg in Zutphen
          </h1>
          <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: C.tekstMid }}>
            Wij behandelen rugklachten, nekklachten, sportblessures en bekkenklachten, en begeleiden u na een operatie. U heeft geen verwijzing nodig.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <a href="#afspraak" className="px-7 py-4 rounded-lg text-white font-semibold text-center"
              style={{ background: C.accent, touchAction: "manipulation" }}>
              Maak een afspraak
            </a>
            <a href="tel:0575123456" className="px-7 py-4 rounded-lg font-semibold text-center"
              style={{ background: C.bg, color: C.tekst, border: `1px solid ${C.border}`, touchAction: "manipulation" }}>
              Bel 0575 12 34 56
            </a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm" style={{ color: C.tekstMid }}>
            <span>✓ BIG-geregistreerd</span>
            <span>✓ Wij declareren bij uw verzekeraar</span>
            <span>✓ Gratis parkeren</span>
          </div>
        </div>
        <div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
          <Image
            src="/demo/fysiofit/praktijk.jpg"
            alt="Behandelkamer van FysioFit met een behandeltafel"
            fill
            priority
            sizes="(min-width: 1024px) 440px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="p-6 rounded-b-xl" style={{ background: C.bg, border: `1px solid ${C.border}`, borderTop: "none" }}>
          <h2 className="text-sm font-semibold mb-2" style={{ color: C.tekst }}>De praktijk in het kort</h2>
          <dl>
            {kort.map((k, i) => (
              <div key={k.l} className="flex justify-between gap-4 py-3 text-sm"
                style={{ borderTop: i === 0 ? "none" : `1px solid ${C.border}` }}>
                <dt style={{ color: C.tekstMid }}>{k.l}</dt>
                <dd className="font-medium text-right" style={{ color: C.tekst }}>{k.w}</dd>
              </div>
            ))}
          </dl>
        </div>
        </div>
      </div>
    </section>
  );
}

function TrustBalk() {
  const items = ["BIG-geregistreerd", "Lid van KNGF", "AGB-geregistreerd", "Klachtenregeling via SKGE"];
  return (
    <div className="py-4 px-6" style={{ background: C.accent }}>
      <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-x-8 gap-y-1 text-sm text-white/90">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}

function Behandelingen() {
  const behandelingen = [
    { naam: "Rugklachten", tekst: "Pijn bij opstaan, bukken of na lang zitten." },
    { naam: "Nekklachten", tekst: "Stijfheid of pijn in nek en schouders, bijvoorbeeld na beeldschermwerk." },
    { naam: "Sportblessures", tekst: "Verstuikingen, spierblessures en overbelasting, met advies om herhaling te voorkomen." },
    { naam: "Revalidatie", tekst: "Oefenen en opbouwen na een operatie of ziekenhuisopname." },
    { naam: "Bekkenfysiotherapie", tekst: "Bekkenklachten tijdens of na een zwangerschap." },
    { naam: "Droge naaldtherapie", tekst: "Bij hardnekkige spierpijn of triggerpoints. Vergoeding verschilt per polis." },
  ];
  return (
    <section id="behandelingen" className="py-16 sm:py-20 px-6" style={{ background: C.bgGrijs }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-3" style={{ color: C.tekst }}>Waarmee wij u helpen</h2>
          <p style={{ color: C.tekstMid }}>Of een behandeling vergoed wordt, hangt af van uw verzekering. Lees hieronder hoe dat werkt.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-x-12">
          {behandelingen.map((b) => (
            <div key={b.naam} className="py-5" style={{ borderTop: `1px solid ${C.border}` }}>
              <h3 className="font-semibold mb-1" style={{ color: C.tekst }}>{b.naam}</h3>
              <p className="text-sm leading-relaxed" style={{ color: C.tekstMid }}>{b.tekst}</p>
            </div>
          ))}
        </div>
        <a href="#afspraak" className="inline-block mt-6 text-sm font-semibold underline underline-offset-4"
          style={{ color: C.accent, touchAction: "manipulation" }}>
          Afspraak maken
        </a>
      </div>
    </section>
  );
}

function PraktijkFotos() {
  const fotos = [
    { src: "/demo/fysiofit/behandeling.jpg", alt: "Een therapeut behandelt de nek van een patiënt", label: "Behandeling met de hand" },
    { src: "/demo/fysiofit/oefenen.jpg", alt: "Yogamat, handdoek en gewichten klaar voor oefeningen", label: "Oefenen op de praktijk" },
    { src: "/demo/fysiofit/ontvangst.jpg", alt: "Lichte ontvangstruimte met balie en wachtruimte", label: "Ontvangst en wachtruimte" },
  ];
  return (
    <section className="py-16 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8" style={{ color: C.tekst }}>Een kijkje in de praktijk</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {fotos.map((f) => (
            <figure key={f.src}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1152px) 370px, (min-width: 640px) 33vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-sm" style={{ color: C.tekstMid }}>{f.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Vergoeding() {
  return (
    <section id="vergoeding" className="py-16 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10" style={{ color: C.tekst }}>Wordt mijn behandeling vergoed?</h2>
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          <div>
            <h3 className="font-bold mb-2" style={{ color: C.tekst }}>Basisverzekering</h3>
            <p className="leading-relaxed" style={{ color: C.tekstMid }}>
              Fysiotherapie zit alleen in de basisverzekering bij bepaalde chronische aandoeningen, vanaf de 21e behandeling. Behandelingen daarvoor gaan af van uw eigen risico.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-2" style={{ color: C.tekst }}>Aanvullende verzekering</h3>
            <p className="leading-relaxed" style={{ color: C.tekstMid }}>
              Veel aanvullende verzekeringen vergoeden 9 tot 18 behandelingen per jaar. Het exacte aantal staat in uw polis. Komt u er niet uit, dan zoeken wij het gratis voor u uit.
            </p>
          </div>
        </div>
        <p className="mt-10 pt-6 leading-relaxed" style={{ color: C.tekstMid, borderTop: `1px solid ${C.border}` }}>
          Twijfelt u? Bel ons op{" "}
          <a href="tel:0575123456" className="font-semibold underline underline-offset-4" style={{ color: C.accent, touchAction: "manipulation" }}>0575 12 34 56</a>{" "}
          en geef uw verzekeraar en polis door.
        </p>
      </div>
    </section>
  );
}

function Team() {
  const team = [
    { naam: "Lisa van den Berg", titel: "Hoofdtherapeut", spec: "Rugklachten en revalidatie", jaren: "12 jaar", quote: "Ik zoek eerst uit waar de klacht vandaan komt en leg uit wat u zelf kunt doen. Dan heeft u minder behandelingen nodig." },
    { naam: "Mark Jansen", titel: "Sportfysiotherapeut", spec: "Sportblessures en preventie", jaren: "8 jaar", quote: "Bij sporters kijk ik naar belasting en training, niet alleen naar de blessure zelf." },
    { naam: "Sarah Kuipers", titel: "Bekkenfysiotherapeut", spec: "Bekken en zwangerschap", jaren: "6 jaar", quote: "Bekkenklachten zijn goed te behandelen. U hoeft zich er niet voor te schamen." },
  ];
  return (
    <section id="team" className="py-16 sm:py-20 px-6" style={{ background: C.bgGrijs }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10" style={{ color: C.tekst }}>Uw therapeuten</h2>
        <div>
          {team.map((t) => (
            <div key={t.naam} className="grid md:grid-cols-[1fr_1.6fr] gap-2 md:gap-10 py-6" style={{ borderTop: `1px solid ${C.border}` }}>
              <div>
                <h3 className="font-bold" style={{ color: C.tekst }}>{t.naam}</h3>
                <p className="text-sm font-medium" style={{ color: C.accent }}>{t.titel}</p>
                <p className="text-sm" style={{ color: C.tekstMid }}>{t.spec}, {t.jaren} ervaring</p>
              </div>
              <p className="leading-relaxed" style={{ color: C.tekstMid }}>&ldquo;{t.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const reviews = [
    { naam: "Anneke de V.", tekst: "Ik had weken last van mijn rug. Lisa vond na de eerste afspraak waar het vandaan kwam, en na vijf behandelingen kon ik weer normaal werken.", platform: "Zorgkaart Nederland" },
    { naam: "Marieke S.", tekst: "Sarah nam mijn bekkenklachten na de bevalling serieus en gaf duidelijke oefeningen mee. Daar had ik eerder naar gezocht.", platform: "Zorgkaart Nederland" },
  ];
  return (
    <section className="py-16 sm:py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-2" style={{ color: C.tekst }}>Wat patiënten zeggen</h2>
        <p className="mb-10" style={{ color: C.tekstMid }}>Gemiddeld een 9,1 op Zorgkaart Nederland, op basis van 62 beoordelingen.</p>
        <div className="grid md:grid-cols-2 gap-10">
          {reviews.map((r) => (
            <figure key={r.naam} className="pl-5" style={{ borderLeft: `3px solid ${C.accentLicht}` }}>
              <blockquote className="leading-relaxed mb-3" style={{ color: C.tekst }}>&ldquo;{r.tekst}&rdquo;</blockquote>
              <figcaption className="text-sm" style={{ color: C.tekstMid }}>
                <span className="font-semibold" style={{ color: C.tekst }}>{r.naam}</span>, {r.platform}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const vragen = [
    { v: "Heb ik een verwijzing nodig?", a: "Nee. U kunt direct bij ons een afspraak maken, zonder verwijzing van de huisarts." },
    { v: "Hoe snel kan ik terecht?", a: "Nieuwe patiënten kunnen meestal binnen 2 werkdagen terecht. Als u belt, plannen we direct een moment in." },
    { v: "Wat kost een behandeling?", a: "Ons tarief is €47 per sessie. Of uw verzekeraar dat vergoedt, hangt af van uw polis. Wij declareren rechtstreeks bij uw verzekeraar." },
    { v: "Waar kan ik parkeren?", a: "Naast de praktijk aan de Deventerweg zijn gratis parkeerplaatsen." },
  ];
  return (
    <section className="py-16 sm:py-20 px-6" style={{ background: C.bgGrijs }}>
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-8" style={{ color: C.tekst }}>Veelgestelde vragen</h2>
        <dl>
          {vragen.map((faq) => (
            <div key={faq.v} className="py-5" style={{ borderTop: `1px solid ${C.border}` }}>
              <dt className="font-semibold mb-1.5" style={{ color: C.tekst }}>{faq.v}</dt>
              <dd className="text-sm leading-relaxed" style={{ color: C.tekstMid }}>{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Afspraak() {
  const veld = { background: C.bg, border: `1px solid ${C.border}`, color: C.tekst, touchAction: "manipulation" as const };
  return (
    <section id="afspraak" className="py-16 sm:py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: C.tekst }}>Afspraak maken</h2>
            <p className="leading-relaxed mb-8" style={{ color: C.tekstMid }}>Vul het formulier in. Wij bellen u dezelfde werkdag terug om een afspraak in te plannen.</p>
            <dl className="space-y-4">
              {[
                { label: "Adres", waarde: "Deventerweg 12, 7203 AC Zutphen" },
                { label: "Telefoon", waarde: "0575 12 34 56" },
                { label: "Openingstijden", waarde: "Maandag t/m vrijdag, 08:00 tot 18:00" },
              ].map((i) => (
                <div key={i.label}>
                  <dt className="text-xs font-semibold mb-0.5" style={{ color: C.tekstMid }}>{i.label}</dt>
                  <dd className="text-sm" style={{ color: C.tekst }}>{i.waarde}</dd>
                </div>
              ))}
            </dl>
          </div>
          <form action="#" className="p-6 sm:p-8 rounded-xl space-y-4" style={{ background: C.bgGrijs, border: `1px solid ${C.border}` }}>
            <div className="grid grid-cols-2 gap-4">
              {[{ id: "voornaam", l: "Voornaam *", p: "Jan", t: "text" }, { id: "achternaam", l: "Achternaam *", p: "de Vries", t: "text" }].map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="block text-xs font-semibold mb-1.5" style={{ color: C.tekst }}>{f.l}</label>
                  <input id={f.id} type={f.t} required placeholder={f.p} className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={veld} />
                </div>
              ))}
            </div>
            <div>
              <label htmlFor="telefoon" className="block text-xs font-semibold mb-1.5" style={{ color: C.tekst }}>Telefoonnummer *</label>
              <input id="telefoon" type="tel" required placeholder="06 12 34 56 78" className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={veld} />
            </div>
            <div>
              <label htmlFor="klacht" className="block text-xs font-semibold mb-1.5" style={{ color: C.tekst }}>Uw klacht</label>
              <select id="klacht" className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={veld}>
                <option value="">Kies uw klacht</option>
                {["Rugklachten", "Nekklachten", "Sportblessure", "Revalidatie", "Bekkenproblemen", "Anders"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="verzekeraar" className="block text-xs font-semibold mb-1.5" style={{ color: C.tekst }}>Zorgverzekeraar</label>
              <input id="verzekeraar" type="text" placeholder="bijvoorbeeld CZ, Zilveren Kruis of VGZ" className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={veld} />
              <p className="text-xs mt-1" style={{ color: C.tekstMid }}>Wij zoeken gratis voor u uit of de behandeling vergoed wordt.</p>
            </div>
            <button type="submit" className="w-full py-3.5 rounded-lg text-white font-semibold"
              style={{ background: C.accent, touchAction: "manipulation" }}>
              Stuur aanvraag in
            </button>
            <p className="text-xs text-center" style={{ color: C.tekstMid }}>Wij gebruiken uw gegevens alleen om u terug te bellen.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function ZorgFooter() {
  return (
    <footer className="py-10 px-6" style={{ background: C.tekst, color: "rgba(255,255,255,0.6)" }}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div><span className="text-white font-semibold">FysioFit Zutphen</span> · Deventerweg 12 · KvK 12345678</div>
        <div className="flex gap-4">
          <span>BIG-geregistreerd</span>
          <span>·</span>
          <span>KNGF-lid</span>
          <span>·</span>
          <Link href="/privacy" style={{ touchAction: "manipulation" }} className="hover:text-white transition-colors">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
