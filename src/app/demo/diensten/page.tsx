import Image from "next/image";
import Link from "next/link";

export const metadata = {
  robots: { index: false, follow: false },
  title: "Barbershop Yazan, knippen en baard trimmen in Zutphen · Demo door LifeGix",
  description:
    "Barbershop Yazan aan de Laarstraat in Zutphen. Heren knippen, fades en baard trimmen. Open van maandag tot en met zaterdag.",
};

/* Kleuren
   #0e0b07  achtergrond (warm diepbruin)
   #1c1510  vlakken
   #c9a84c  goud (accent)
   #f5f0e8  hoofdtekst
   #8b1a1a  rood, alleen in het paaltje van het logo */

const BODY = "rgba(245,240,232,0.72)";
const MUTED = "rgba(245,240,232,0.55)";
const LINE = "rgba(201,168,76,0.18)";

const TELEFOON = "+31 575 123 456";

const prijslijst = [
  {
    nummer: "01",
    dienst: "Heren knippen",
    prijs: "€18",
    tekst: "Knippen met schaar of tondeuse, wassen en föhnen. De neklijn wordt bijgewerkt.",
  },
  {
    nummer: "02",
    dienst: "Baard trimmen",
    prijs: "€12",
    tekst: "Baard in model knippen en de lijnen bijwerken, met warme handdoek en baardbalsem.",
  },
  {
    nummer: "03",
    dienst: "Knip + baard",
    prijs: "€25",
    tekst: "Knippen en baard in één afspraak, met wassen en stylen.",
  },
  {
    nummer: "04",
    dienst: "Fade / skin fade",
    prijs: "€22",
    tekst: "High, mid of low fade, op wens tot op de huid. Met een strakke contourlijn.",
  },
  {
    nummer: "05",
    dienst: "Kinderen",
    prijs: "€12",
    tekst: "Knippen voor kinderen tot en met 12 jaar.",
  },
  {
    nummer: "06",
    dienst: "Contouren bijwerken",
    prijs: "€8",
    tekst: "Alleen nek en lijnen, tussen twee knipbeurten in.",
  },
];

const openingstijden = [
  { dag: "Maandag", tijd: "09:00 – 18:00" },
  { dag: "Dinsdag", tijd: "09:00 – 18:00" },
  { dag: "Woensdag", tijd: "09:00 – 18:00" },
  { dag: "Donderdag", tijd: "09:00 – 18:00" },
  { dag: "Vrijdag", tijd: "09:00 – 18:00" },
  { dag: "Zaterdag", tijd: "09:00 – 17:00" },
  { dag: "Zondag", tijd: "Gesloten" },
];

const veldStijl = {
  background: "rgba(245,240,232,0.04)",
  border: "1px solid rgba(201,168,76,0.25)",
  borderRadius: "2px",
  color: "#f5f0e8",
} as const;

/* ─────────────────────────────────────────────────────────────
   Losse iconen (alle lijniconen met dezelfde lijndikte)
───────────────────────────────────────────────────────────── */
function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.122 1.524 5.856L0 24l6.338-1.503A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.785 9.785 0 01-5.003-1.369l-.36-.213-3.732.885.918-3.633-.235-.374A9.77 9.77 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182c5.42 0 9.818 4.398 9.818 9.818 0 5.42-4.398 9.818-9.818 9.818z" />
    </svg>
  );
}

function PhoneIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C9.6 21 3 14.4 3 6.5c0-.6.4-1 1-1H7.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   DEMO-LABEL
───────────────────────────────────────────────────────────── */
function DemoBanner() {
  return (
    <div
      className="fixed bottom-24 sm:bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full text-xs pointer-events-none select-none"
      style={{ background: "#ffffff", color: "#374151", border: "1px solid #e5e7eb", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", whiteSpace: "nowrap" }}
    >
      Demo door <span style={{ color: "#7c3aed", fontWeight: 700 }}>Lifegix</span>, niet een echte website
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────────────────────── */
function Navbar() {
  return (
    <header className="fixed top-8 left-0 right-0 z-40 px-4 sm:px-6">
      <nav
        className="max-w-5xl mx-auto flex items-center justify-between h-16 px-5 sm:px-8"
        style={{
          background: "#0e0b07",
          border: `1px solid ${LINE}`,
          borderRadius: "4px",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 flex items-center justify-center flex-shrink-0"
            style={{ border: "1.5px solid rgba(201,168,76,0.5)", borderRadius: "2px" }}
          >
            <svg width="14" height="18" viewBox="0 0 14 18" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="12" height="16" rx="1" stroke="#c9a84c" strokeWidth="1.2" />
              <path d="M1 5h12M1 9h12M1 13h12" stroke="#8b1a1a" strokeWidth="1.5" />
              <circle cx="7" cy="9" r="1.2" fill="#c9a84c" />
            </svg>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-base font-bold" style={{ color: "#f5f0e8", letterSpacing: "0.05em" }}>
              BARBERSHOP
            </span>
            <span className="text-xs font-bold tracking-widest" style={{ color: "#c9a84c", letterSpacing: "0.15em" }}>
              YAZAN
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {(["Diensten", "Reviews", "Contact"] as const).map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="text-xs tracking-widest font-medium"
              style={{ touchAction: "manipulation", color: BODY, letterSpacing: "0.12em" }}
            >
              {label.toUpperCase()}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="px-5 py-2.5 text-xs font-bold tracking-widest"
          style={{
            touchAction: "manipulation",
            background: "#c9a84c",
            color: "#0e0b07",
            letterSpacing: "0.1em",
            borderRadius: "2px",
          }}
        >
          AFSPRAAK
        </a>
      </nav>
    </header>
  );
}

/* ─────────────────────────────────────────────────────────────
   HERO, links uitgelijnd
───────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-44 pb-24 sm:pt-52 sm:pb-32">
      <Image
        src="/demo/yazan/zaak.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(14,11,7,0.94) 0%, rgba(14,11,7,0.84) 55%, rgba(14,11,7,0.6) 100%)" }} />
      <div className="relative max-w-5xl mx-auto">
        <p
          className="text-xs font-bold tracking-widest mb-8"
          style={{ color: "#c9a84c", letterSpacing: "0.2em" }}
        >
          SINDS 2016 · ZUTPHEN
        </p>

        <h1
          className="max-w-3xl font-serif leading-none tracking-tight"
          style={{
            color: "#f5f0e8",
            fontSize: "clamp(2.6rem, 7vw, 5.25rem)",
            letterSpacing: "-0.01em",
            fontWeight: 700,
          }}
        >
          Knippen en baard
          <br />
          <span style={{ color: "#c9a84c", fontStyle: "italic" }}>in Zutphen.</span>
        </h1>

        <p className="mt-8 max-w-lg text-base leading-relaxed" style={{ color: BODY }}>
          Barbershop Yazan zit aan de Laarstraat. Heren knippen vanaf €18, baard trimmen €12. Een afspraak maak je via
          de telefoon, WhatsApp of het formulier hieronder.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:items-center">
          <a
            href="#contact"
            className="px-10 py-4 text-sm font-bold tracking-widest text-center"
            style={{
              touchAction: "manipulation",
              background: "#c9a84c",
              color: "#0e0b07",
              letterSpacing: "0.12em",
              borderRadius: "2px",
            }}
          >
            AFSPRAAK MAKEN
          </a>
          <a
            href="https://wa.me/31575123456?text=Hallo%2C%20ik%20wil%20graag%20een%20afspraak%20maken%20bij%20Barbershop%20Yazan."
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 text-sm font-semibold tracking-widest flex items-center justify-center gap-2.5"
            style={{
              touchAction: "manipulation",
              border: "1px solid rgba(201,168,76,0.4)",
              color: "#f5f0e8",
              letterSpacing: "0.1em",
              borderRadius: "2px",
            }}
          >
            <WhatsAppIcon />
            WHATSAPP
          </a>
        </div>

        <p className="mt-12 text-xs tracking-widest leading-loose" style={{ color: MUTED, letterSpacing: "0.12em" }}>
          LAARSTRAAT 9, ZUTPHEN
          <br />
          MA–VR 09:00–18:00 · ZA 09:00–17:00 · ZO GESLOTEN
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   DIENSTEN, één prijslijst
───────────────────────────────────────────────────────────── */
function Diensten() {
  return (
    <section id="diensten" className="py-24 px-6" style={{ borderTop: `1px solid ${LINE}` }}>
      <div className="max-w-5xl mx-auto grid lg:grid-cols-[1fr_1.7fr] gap-12 lg:gap-20">
        <div>
          <p
            className="text-xs font-bold tracking-widest mb-3"
            style={{ color: "#c9a84c", letterSpacing: "0.2em" }}
          >
            DIENSTEN EN PRIJZEN
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold leading-tight" style={{ color: "#f5f0e8" }}>
            Wat we doen
            <br />
            <span style={{ color: "#c9a84c", fontStyle: "italic" }}>en wat het kost.</span>
          </h2>
          <p className="mt-6 text-sm leading-relaxed max-w-xs" style={{ color: BODY }}>
            Alle prijzen zijn inclusief btw. Pinnen en contant betalen kan allebei.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block px-8 py-3.5 text-xs font-bold tracking-widest"
            style={{
              touchAction: "manipulation",
              background: "#c9a84c",
              color: "#0e0b07",
              letterSpacing: "0.12em",
              borderRadius: "2px",
            }}
          >
            AFSPRAAK MAKEN
          </a>
        </div>

        <ul style={{ borderTop: `1px solid ${LINE}` }}>
          {prijslijst.map((d) => (
            <li
              key={d.dienst}
              className="grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[3rem_1fr_auto] gap-x-3 items-baseline py-5"
              style={{ borderBottom: `1px solid ${LINE}` }}
            >
              <span className="font-serif text-sm" style={{ color: "rgba(201,168,76,0.7)" }}>
                {d.nummer}
              </span>
              <div>
                <h3 className="font-serif text-lg font-bold" style={{ color: "#f5f0e8" }}>
                  {d.dienst}
                </h3>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: MUTED }}>
                  {d.tekst}
                </p>
              </div>
              <span className="font-serif text-xl font-bold" style={{ color: "#c9a84c" }}>
                {d.prijs}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   REVIEWS (voorbeeldteksten)
───────────────────────────────────────────────────────────── */
function FotoStrook() {
  const fotos = [
    { src: "/demo/yazan/stoel.jpg", alt: "Barberstoel in een lichte zaak", label: "De zaak" },
    { src: "/demo/yazan/gereedschap.jpg", alt: "Scharen en kammen op een houten plank", label: "Vakwerk" },
    { src: "/demo/yazan/verzorging.jpg", alt: "Flesje met baardolie, kam en handdoek", label: "Baardverzorging" },
  ];
  return (
    <section className="px-6 pb-24" style={{ borderTop: `1px solid ${LINE}`, paddingTop: "6rem" }}>
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3">
        {fotos.map((f) => (
          <figure key={f.src}>
            <div className="relative aspect-[4/3] overflow-hidden" style={{ borderRadius: "2px" }}>
              <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1024px) 330px, (min-width: 640px) 33vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs tracking-widest" style={{ color: MUTED, letterSpacing: "0.14em" }}>
              {f.label.toUpperCase()}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="py-24 px-6" style={{ borderTop: `1px solid ${LINE}` }}>
      <div className="max-w-5xl mx-auto">
        <p
          className="text-xs font-bold tracking-widest mb-3"
          style={{ color: "#c9a84c", letterSpacing: "0.2em" }}
        >
          REVIEWS
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-14" style={{ color: "#f5f0e8" }}>
          Wat klanten zeggen
        </h2>

        <div className="grid md:grid-cols-5 gap-x-14 gap-y-10">
          <figure className="md:col-span-3 md:row-span-2" style={{ borderLeft: "2px solid #c9a84c", paddingLeft: "1.5rem" }}>
            <blockquote className="font-serif text-xl sm:text-2xl leading-snug" style={{ color: "#f5f0e8" }}>
              Ik kom al jaren bij Yazan. Hij weet wat ik wil zonder dat ik veel hoef uit te leggen. Goede knip, en er is
              altijd tijd voor een praatje.
            </blockquote>
            <figcaption className="mt-5 text-sm" style={{ color: MUTED }}>
              Khalid A. · Heren knippen
            </figcaption>
          </figure>

          <figure style={{ borderLeft: `2px solid ${LINE}`, paddingLeft: "1.5rem" }} className="md:col-span-2">
            <blockquote className="text-sm leading-relaxed" style={{ color: BODY }}>
              Knip en baard in één afspraak scheelt tijd en geld. Netjes gedaan en je zit er niet lang.
            </blockquote>
            <figcaption className="mt-4 text-sm" style={{ color: MUTED }}>
              Tom B. · Knip + baard
            </figcaption>
          </figure>

          <figure style={{ borderLeft: `2px solid ${LINE}`, paddingLeft: "1.5rem" }} className="md:col-span-2">
            <blockquote className="text-sm leading-relaxed" style={{ color: BODY }}>
              Mijn twee zoons knippen hier. Yazan neemt de tijd voor ze, ook als ze niet stilzitten.
            </blockquote>
            <figcaption className="mt-4 text-sm" style={{ color: MUTED }}>
              Reza M. · Kinderen
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   WERKWIJZE
───────────────────────────────────────────────────────────── */
function Werkwijze() {
  const stappen = [
    {
      titel: "Afspraak maken",
      omschrijving: "Bel, stuur een WhatsApp of vul het formulier in. We reageren dezelfde dag.",
    },
    {
      titel: "In de stoel",
      omschrijving: "Je zegt wat je wilt en Yazan knipt. Twijfel je, dan denkt hij mee over wat bij je past.",
    },
    {
      titel: "Afrekenen",
      omschrijving: "Pinnen of contant. De prijzen staan hierboven, inclusief btw.",
    },
  ];

  return (
    <section className="py-24 px-6" style={{ borderTop: `1px solid ${LINE}` }}>
      <div className="max-w-5xl mx-auto">
        <p
          className="text-xs font-bold tracking-widest mb-3"
          style={{ color: "#c9a84c", letterSpacing: "0.2em" }}
        >
          HOE HET WERKT
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-12" style={{ color: "#f5f0e8" }}>
          Zo gaat een afspraak
        </h2>

        <ol style={{ borderTop: `1px solid ${LINE}` }}>
          {stappen.map((stap, i) => (
            <li
              key={stap.titel}
              className="grid sm:grid-cols-[4rem_14rem_1fr] gap-x-6 gap-y-1 py-6"
              style={{ borderBottom: `1px solid ${LINE}` }}
            >
              <span className="font-serif text-2xl" style={{ color: "rgba(201,168,76,0.7)" }}>
                {i + 1}
              </span>
              <h3 className="font-serif text-xl font-bold" style={{ color: "#f5f0e8" }}>
                {stap.titel}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: BODY }}>
                {stap.omschrijving}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   CONTACT
───────────────────────────────────────────────────────────── */
function Contact() {
  return (
    <section id="contact" className="py-24 px-6" style={{ borderTop: `1px solid ${LINE}` }}>
      <div className="max-w-5xl mx-auto">
        <p
          className="text-xs font-bold tracking-widest mb-3"
          style={{ color: "#c9a84c", letterSpacing: "0.2em" }}
        >
          CONTACT
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-14" style={{ color: "#f5f0e8" }}>
          Afspraak maken
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Links, gegevens */}
          <div className="space-y-10">
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+31575123456"
                className="flex flex-col gap-1.5 p-5"
                style={{
                  touchAction: "manipulation",
                  background: "#1c1510",
                  border: "1px solid rgba(201,168,76,0.3)",
                  borderRadius: "2px",
                  color: "#c9a84c",
                }}
              >
                <PhoneIcon className="w-5 h-5" />
                <span className="mt-1 text-sm font-semibold" style={{ color: "#f5f0e8" }}>Bellen</span>
                <span className="text-xs" style={{ color: BODY }}>{TELEFOON}</span>
              </a>
              <a
                href="https://wa.me/31575123456?text=Hallo%2C%20ik%20wil%20graag%20een%20afspraak%20maken."
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-1.5 p-5"
                style={{
                  touchAction: "manipulation",
                  background: "#1c1510",
                  border: "1px solid rgba(201,168,76,0.3)",
                  borderRadius: "2px",
                  color: "#c9a84c",
                }}
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span className="mt-1 text-sm font-semibold" style={{ color: "#f5f0e8" }}>WhatsApp</span>
                <span className="text-xs" style={{ color: BODY }}>Stuur een bericht</span>
              </a>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-widest mb-3" style={{ color: "#c9a84c", letterSpacing: "0.15em" }}>
                ADRES
              </h3>
              <p className="text-base font-semibold" style={{ color: "#f5f0e8" }}>Laarstraat 9, Zutphen</p>
              <p className="text-sm mt-0.5" style={{ color: MUTED }}>In het centrum.</p>
              <a
                href="https://maps.google.com/?q=Laarstraat+9+Zutphen"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm mt-2 inline-block underline underline-offset-4"
                style={{ touchAction: "manipulation", color: "#c9a84c" }}
              >
                Route in Google Maps
              </a>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-widest mb-3" style={{ color: "#c9a84c", letterSpacing: "0.15em" }}>
                OPENINGSTIJDEN
              </h3>
              <ul style={{ borderTop: `1px solid ${LINE}` }}>
                {openingstijden.map((o) => (
                  <li
                    key={o.dag}
                    className="flex items-center justify-between text-sm py-2.5"
                    style={{ borderBottom: `1px solid ${LINE}` }}
                  >
                    <span style={{ color: BODY }}>{o.dag}</span>
                    <span style={{ color: o.dag === "Zondag" ? MUTED : "#f5f0e8" }}>{o.tijd}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm" style={{ color: MUTED }}>
                Op vrijdag en zaterdag is het vaak druk. Maak dan liever eerst een afspraak.
              </p>
            </div>
          </div>

          {/* Rechts, formulier */}
          <div
            className="p-6 sm:p-8"
            style={{
              background: "#1c1510",
              border: "1px solid rgba(201,168,76,0.25)",
              borderRadius: "2px",
            }}
          >
            <p className="font-serif text-xl font-bold" style={{ color: "#f5f0e8" }}>
              Afspraak aanvragen
            </p>
            <p className="text-sm mt-1 mb-6" style={{ color: MUTED }}>
              We reageren dezelfde dag.
            </p>

            <form className="space-y-4" action="#">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="voornaam" className="block text-xs font-bold tracking-widest mb-1.5" style={{ color: MUTED, letterSpacing: "0.1em" }}>
                    VOORNAAM
                  </label>
                  <input id="voornaam" name="voornaam" type="text" autoComplete="given-name" placeholder="Ahmed" className="w-full px-4 py-3 text-sm outline-none" style={veldStijl} />
                </div>
                <div>
                  <label htmlFor="achternaam" className="block text-xs font-bold tracking-widest mb-1.5" style={{ color: MUTED, letterSpacing: "0.1em" }}>
                    ACHTERNAAM
                  </label>
                  <input id="achternaam" name="achternaam" type="text" autoComplete="family-name" placeholder="de Vries" className="w-full px-4 py-3 text-sm outline-none" style={veldStijl} />
                </div>
              </div>

              <div>
                <label htmlFor="telefoon" className="block text-xs font-bold tracking-widest mb-1.5" style={{ color: MUTED, letterSpacing: "0.1em" }}>
                  TELEFOONNUMMER
                </label>
                <input id="telefoon" name="telefoon" type="tel" autoComplete="tel" placeholder="06 12 34 56 78" className="w-full px-4 py-3 text-sm outline-none" style={veldStijl} />
              </div>

              <div>
                <label htmlFor="dienst" className="block text-xs font-bold tracking-widest mb-1.5" style={{ color: MUTED, letterSpacing: "0.1em" }}>
                  GEWENSTE DIENST
                </label>
                <select
                  id="dienst"
                  name="dienst"
                  className="w-full px-4 py-3 text-sm outline-none appearance-none"
                  style={{ ...veldStijl, background: "#1c1510", color: BODY }}
                >
                  <option value="">Kies een dienst…</option>
                  <option value="knippen">Heren knippen (€18)</option>
                  <option value="baard">Baard trimmen (€12)</option>
                  <option value="combo">Knip + baard (€25)</option>
                  <option value="fade">Fade / skin fade (€22)</option>
                  <option value="kinderen">Kinderen (€12)</option>
                  <option value="contouren">Contouren bijwerken (€8)</option>
                </select>
              </div>

              <div>
                <label htmlFor="voorkeur" className="block text-xs font-bold tracking-widest mb-1.5" style={{ color: MUTED, letterSpacing: "0.1em" }}>
                  VOORKEUR DAG EN TIJD
                </label>
                <input id="voorkeur" name="voorkeur" type="text" placeholder="Bijvoorbeeld vrijdagmiddag" className="w-full px-4 py-3 text-sm outline-none" style={veldStijl} />
              </div>

              <div>
                <label htmlFor="wensen" className="block text-xs font-bold tracking-widest mb-1.5" style={{ color: MUTED, letterSpacing: "0.1em" }}>
                  OPMERKING (OPTIONEEL)
                </label>
                <textarea id="wensen" name="wensen" rows={2} placeholder="Bijvoorbeeld welke fade of hoe kort" className="w-full px-4 py-3 text-sm outline-none resize-none" style={veldStijl} />
              </div>

              <button
                type="submit"
                className="w-full py-4 text-sm font-bold tracking-widest"
                style={{
                  touchAction: "manipulation",
                  background: "#c9a84c",
                  color: "#0e0b07",
                  letterSpacing: "0.12em",
                  borderRadius: "2px",
                }}
              >
                AFSPRAAK AANVRAGEN
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   VASTE BALK OP MOBIEL
───────────────────────────────────────────────────────────── */
function StickyMobileCTA() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 sm:hidden px-4 py-3"
      style={{ background: "#0e0b07", borderTop: `1px solid ${LINE}` }}
    >
      <div className="flex gap-2.5">
        <a
          href="tel:+31575123456"
          className="flex-shrink-0 flex items-center justify-center w-14 h-14"
          style={{
            touchAction: "manipulation",
            background: "#1c1510",
            border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: "2px",
            color: "#c9a84c",
          }}
          aria-label="Bellen"
        >
          <PhoneIcon className="w-5 h-5" />
        </a>
        <a
          href="#contact"
          className="flex-1 flex items-center justify-center h-14 text-sm font-bold tracking-widest"
          style={{
            touchAction: "manipulation",
            background: "#c9a84c",
            color: "#0e0b07",
            letterSpacing: "0.1em",
            borderRadius: "2px",
          }}
        >
          AFSPRAAK MAKEN
        </a>
        <a
          href="https://wa.me/31575123456?text=Hallo%2C%20ik%20wil%20graag%20een%20afspraak%20maken."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 flex items-center justify-center w-14 h-14"
          style={{
            touchAction: "manipulation",
            background: "#1c1510",
            border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: "2px",
            color: "#c9a84c",
          }}
          aria-label="WhatsApp"
        >
          <WhatsAppIcon className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="py-8 px-6 mt-auto mb-40 sm:mb-0" style={{ borderTop: `1px solid ${LINE}` }}>
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-6 h-6 flex items-center justify-center flex-shrink-0"
            style={{ border: "1px solid rgba(201,168,76,0.3)", borderRadius: "2px" }}
          >
            <svg width="10" height="12" viewBox="0 0 14 18" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="12" height="16" rx="1" stroke="#c9a84c" strokeWidth="1.2" />
              <path d="M1 6h12M1 10h12M1 14h12" stroke="#8b1a1a" strokeWidth="1.2" />
            </svg>
          </div>
          <span className="text-sm" style={{ color: MUTED }}>
            © {new Date().getFullYear()} Barbershop <span style={{ color: "#c9a84c" }}>Yazan</span> · Laarstraat 9, Zutphen
          </span>
        </div>
        <span className="text-xs" style={{ color: MUTED }}>
          Demo gebouwd door{" "}
          <Link
            href="/"
            className="underline underline-offset-2"
            style={{ touchAction: "manipulation", color: "#c9a84c" }}
          >
            Lifegix
          </Link>
        </span>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────
   PAGINA (server component, geen "use client")
───────────────────────────────────────────────────────────── */
export default function BarbershopYazanDemo() {
  return (
    <main className="flex flex-col min-h-screen" style={{ background: "#0e0b07" }}>
      <DemoBanner />
      <Navbar />
      <Hero />
      <Diensten />
      <FotoStrook />
      <Reviews />
      <Werkwijze />
      <Contact />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}
