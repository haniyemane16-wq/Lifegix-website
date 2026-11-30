import Link from "next/link";
import RestaurantNavbarClient from "./RestaurantNavbar";

/* Kleuren en lettertype van De Waag */
const GOLD = "#c9a96e";
const TEXT = "#e8ddd0";
const MUTED = "rgba(232,221,208,0.66)";
const FAINT = "rgba(232,221,208,0.52)";
const LINE = "rgba(201,169,110,0.16)";
const SERIF = "Georgia, 'Times New Roman', serif";

const labelStyle = {
  fontSize: "0.68rem",
  letterSpacing: "0.14em",
  textTransform: "uppercase" as const,
  color: "rgba(232,221,208,0.62)",
};

const fieldStyle = {
  background: "rgba(15,10,6,0.6)",
  border: "1px solid rgba(201,169,110,0.22)",
  color: TEXT,
  fontSize: "0.9rem",
  outline: "none",
};

const eyebrowStyle = {
  fontSize: "0.68rem",
  letterSpacing: "0.24em",
  textTransform: "uppercase" as const,
  color: GOLD,
};

/* ─── Metadata ───────────────────────────────────────────── */
export const metadata = {
  robots: { index: false, follow: false },
  title: "Restaurant De Waag, Zutphen | Reserveer online | Demo door LifeGix",
  description:
    "Restaurant aan de Grote Markt in Zutphen, geopend in 2004. Lunch en diner van woensdag tot en met zondag. Reserveer online of bel 0575 12 34 56.",
};

/* ─── Page ───────────────────────────────────────────────── */
export default function HorecaDemoPage() {
  return (
    <main
      className="flex flex-col min-h-screen"
      style={{ background: "#0f0a06", color: TEXT }}
    >
      <RestaurantNavbarClient />
      <Hero />
      <Feiten />
      <Restaurant />
      <MenuHighlights />
      <ChefVerhaal />
      <Reviews />
      <Openingstijden />
      <Reserveren />
      <RestaurantFooter />

      {/* Demo badge */}
      <div
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full text-xs pointer-events-none select-none"
        style={{ background: "#ffffff", color: "#374151", border: "1px solid #e5e7eb", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", whiteSpace: "nowrap" }}
      >
        Demo door{" "}
        <span style={{ color: "#7c3aed", fontWeight: 700 }}>Lifegix</span>, niet een echte website
      </div>
    </main>
  );
}

/* ─── Sterren (alleen bij Google-beoordelingen) ──────────── */
function Sterren({ size = 13 }: { size?: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label="5 van 5 sterren">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          aria-hidden="true"
          style={{ width: size, height: size, color: GOLD }}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

/* ─── Hero ───────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-24 pb-20 text-center overflow-hidden">
      {/* Warm kaarslicht, subtiel */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 40%, rgba(201,169,110,0.07) 0%, rgba(139,60,20,0.04) 50%, transparent 75%)",
        }}
      />

      <div className="relative mb-8 flex items-center gap-4" style={{ opacity: 0.7 }}>
        <div style={{ width: 40, height: 1, background: GOLD }} />
        <span style={eyebrowStyle}>Restaurant De Waag</span>
        <div style={{ width: 40, height: 1, background: GOLD }} />
      </div>

      <h1
        className="relative max-w-4xl leading-none"
        style={{
          fontFamily: SERIF,
          fontSize: "clamp(2.6rem, 7vw, 5.2rem)",
          fontWeight: 400,
          color: TEXT,
          letterSpacing: "-0.01em",
        }}
      >
        Eten aan de{" "}
        <em style={{ color: GOLD, fontStyle: "italic" }}>Grote Markt</em>{" "}
        <span style={{ whiteSpace: "nowrap" }}>in Zutphen</span>
      </h1>

      <p
        className="relative mt-7 max-w-lg leading-relaxed"
        style={{ color: MUTED, fontSize: "1.05rem" }}
      >
        Entrecôte, vis van de dag en zelfgemaakte desserts. Chef Pieter
        Verhagen kookt met vlees, vis en groenten van boeren uit de regio.
        Open van woensdag tot en met zondag, voor lunch en diner.
      </p>

      <p className="relative mt-6" style={{ fontSize: "0.85rem", color: FAINT }}>
        <span style={{ fontFamily: SERIF, color: GOLD, fontSize: "1.05rem" }}>4,8</span>{" "}
        op Google, 312 reviews
      </p>

      <div className="relative mt-9 flex flex-col sm:flex-row gap-4 items-center justify-center">
        <a
          href="#reserveren"
          style={{
            touchAction: "manipulation",
            background: GOLD,
            color: "#0f0a06",
            padding: "14px 36px",
            fontSize: "0.75rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Reserveer een tafel
        </a>
        <a
          href="#menu"
          style={{
            touchAction: "manipulation",
            color: "rgba(232,221,208,0.75)",
            padding: "14px 36px",
            fontSize: "0.75rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontWeight: 500,
            textDecoration: "none",
            border: "1px solid rgba(232,221,208,0.22)",
          }}
        >
          Bekijk het menu
        </a>
      </div>

      <p
        className="relative mt-5"
        style={{ fontSize: "0.75rem", color: FAINT, letterSpacing: "0.04em" }}
      >
        Gratis annuleren tot 4 uur van tevoren
      </p>
    </section>
  );
}

/* ─── Feiten ─────────────────────────────────────────────── */
function Feiten() {
  const items = [
    { waarde: "Sinds 2004", label: "In een pand uit 1697" },
    { waarde: "14 leveranciers", label: "Vlees, vis en groenten uit de regio" },
    { waarde: "Woensdag t/m zondag", label: "Maandag en dinsdag gesloten" },
    { waarde: "Terras", label: "Bij mooi weer op de Grote Markt" },
  ];

  return (
    <div style={{ borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
      <dl className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6">
        {items.map((item) => (
          <div key={item.waarde} className="flex flex-col gap-1">
            <dt style={{ fontFamily: SERIF, fontSize: "0.98rem", color: GOLD }}>
              {item.waarde}
            </dt>
            <dd style={{ fontSize: "0.76rem", color: FAINT, lineHeight: 1.5 }}>
              {item.label}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ─── Het restaurant ─────────────────────────────────────── */
function Restaurant() {
  const rijen = [
    {
      titel: "Het pand",
      tekst:
        "Het restaurant zit in een pand uit 1697 aan de Grote Markt. 's Avonds staan de tafels gedekt met kaarsen.",
    },
    {
      titel: "De inkoop",
      tekst:
        "Pieter haalt zijn producten bij vaste leveranciers in de buurt: de slager in Warnsveld, de visboer in Doetinchem en de groenteboer in Vorden.",
    },
    {
      titel: "De kaart",
      tekst:
        "Een vaste kaart met voor-, hoofd- en nagerechten, plus elke dag een gerecht van het seizoen.",
    },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <h2
            style={{
              fontFamily: SERIF,
              fontSize: "clamp(1.7rem, 3vw, 2.3rem)",
              fontWeight: 400,
              color: TEXT,
              lineHeight: 1.2,
            }}
          >
            Het restaurant
          </h2>
          <p className="mt-4" style={{ color: MUTED, fontSize: "0.93rem", lineHeight: 1.75 }}>
            Lunch en diner aan de Grote Markt in Zutphen, van woensdag tot en
            met zondag.
          </p>
        </div>

        <div className="lg:col-span-8">
          {rijen.map((r, i) => (
            <div
              key={r.titel}
              className="grid sm:grid-cols-[9rem_1fr] gap-x-8 gap-y-2 py-6"
              style={{
                borderTop: `1px solid ${LINE}`,
                borderBottom: i === rijen.length - 1 ? `1px solid ${LINE}` : undefined,
              }}
            >
              <h3 style={{ fontFamily: SERIF, fontSize: "1.1rem", fontWeight: 400, color: GOLD }}>
                {r.titel}
              </h3>
              <p style={{ fontSize: "0.92rem", color: MUTED, lineHeight: 1.75 }}>{r.tekst}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Menu ───────────────────────────────────────────────── */
function MenuHighlights() {
  const categories = [
    {
      naam: "Voorgerechten",
      items: [
        {
          naam: "Ossenstaartsoep",
          beschrijving: "Bouillon van 8 uur trekken, met zuurdesembrood en peterselie",
          prijs: "8,50",
          tag: null,
        },
        {
          naam: "Carpaccio van Black Angus",
          beschrijving: "Truffelaioli, kappertjes en 24 maanden gerijpte parmezaan",
          prijs: "14,50",
          tag: null,
        },
        {
          naam: "Garnalenkroket",
          beschrijving: "Zelfgemaakt met Noordzeegarnalen, met mosterdmayonaise",
          prijs: "12,00",
          tag: null,
        },
      ],
    },
    {
      naam: "Hoofdgerechten",
      items: [
        {
          naam: "Entrecôte 'De Waag'",
          beschrijving: "250 gram Black Angus, droog gerijpt en gebakken op beukenhout, jus van rode wijn",
          prijs: "29,50",
          tag: "Huisgerecht",
        },
        {
          naam: "Zalm op de huid",
          beschrijving: "Noorse zalm, groene asperges uit Limburg, citroenboter",
          prijs: "24,50",
          tag: null,
        },
        {
          naam: "Vegetarisch gerecht van de dag",
          beschrijving: "Verse pasta of risotto, wisselt per seizoen",
          prijs: "19,50",
          tag: "Wisselend",
        },
      ],
    },
    {
      naam: "Nagerechten",
      items: [
        {
          naam: "Crème brûlée",
          beschrijving: "Vanillecrème met een laagje gebrande suiker, rood fruit en munt",
          prijs: "8,00",
          tag: null,
        },
        {
          naam: "Warme chocoladefondant",
          beschrijving: "Belgische chocolade met een vloeibare kern, vanille-ijs",
          prijs: "9,50",
          tag: null,
        },
        {
          naam: "Kaasplankje",
          beschrijving: "Vier Nederlandse en Franse kazen, honing, druiven en crackers",
          prijs: "12,50",
          tag: null,
        },
      ],
    },
  ];

  return (
    <section id="menu" className="py-24 px-6" style={{ borderTop: `1px solid ${LINE}` }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <h2
            style={{
              fontFamily: SERIF,
              fontSize: "clamp(1.9rem, 4vw, 3rem)",
              fontWeight: 400,
              color: TEXT,
            }}
          >
            Menukaart
          </h2>
          <p className="max-w-sm" style={{ color: MUTED, fontSize: "0.9rem", lineHeight: 1.7 }}>
            Dit is de vaste kaart. Daarnaast kookt Pieter elke dag een gerecht
            van het seizoen.
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ border: `1px solid ${LINE}` }}
        >
          {categories.map((cat, catIdx) => (
            <div
              key={cat.naam}
              className="p-8 flex flex-col"
              style={{
                borderRight: catIdx < categories.length - 1 ? `1px solid ${LINE}` : undefined,
              }}
            >
              <div className="mb-7 pb-5" style={{ borderBottom: `1px solid ${LINE}` }}>
                <h3
                  style={{
                    fontFamily: SERIF,
                    fontSize: "1.15rem",
                    fontWeight: 400,
                    color: GOLD,
                    letterSpacing: "0.04em",
                  }}
                >
                  {cat.naam}
                </h3>
              </div>

              <div className="flex flex-col gap-7 flex-1">
                {cat.items.map((item) => (
                  <div key={item.naam}>
                    <div className="flex items-start justify-between gap-3 mb-1.5">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span style={{ fontWeight: 500, color: TEXT, fontSize: "0.92rem" }}>
                            {item.naam}
                          </span>
                          {item.tag && (
                            <span
                              style={{
                                fontSize: "0.62rem",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: GOLD,
                                border: "1px solid rgba(201,169,110,0.35)",
                                padding: "1px 6px",
                              }}
                            >
                              {item.tag}
                            </span>
                          )}
                        </div>
                      </div>
                      <span
                        style={{
                          fontFamily: SERIF,
                          color: GOLD,
                          fontSize: "0.9rem",
                          whiteSpace: "nowrap",
                        }}
                      >
                        € {item.prijs}
                      </span>
                    </div>
                    <p style={{ fontSize: "0.82rem", color: FAINT, lineHeight: 1.65 }}>
                      {item.beschrijving}
                    </p>
                    <div style={{ marginTop: 14, borderBottom: "1px dotted rgba(201,169,110,0.16)" }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5">
          <a
            href="#reserveren"
            style={{
              touchAction: "manipulation",
              background: GOLD,
              color: "#0f0a06",
              padding: "14px 40px",
              fontSize: "0.72rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 700,
              textDecoration: "none",
              display: "inline-block",
              textAlign: "center",
            }}
          >
            Reserveer een tafel
          </a>
          <p style={{ fontSize: "0.8rem", color: FAINT }}>
            Vraag de bediening naar het dagmenu.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─── Chef ───────────────────────────────────────────────── */
function ChefVerhaal() {
  const feiten = [
    { label: "Opgericht", waarde: "2004" },
    { label: "Vaste leveranciers", waarde: "14" },
    { label: "Dagen per week open", waarde: "5" },
  ];

  return (
    <section
      id="over-ons"
      className="py-24 px-6"
      style={{ borderTop: `1px solid ${LINE}` }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          {/* Foto ontbreekt: neutraal vlak met bijschrift */}
          <figure className="order-2 lg:order-1">
            <div
              className="aspect-[4/3] flex items-end p-5"
              style={{
                background: "rgba(232,221,208,0.05)",
                border: "1px solid rgba(232,221,208,0.1)",
              }}
            >
              <figcaption style={{ fontSize: "0.8rem", color: FAINT }}>
                Foto volgt: Pieter Verhagen in de keuken
              </figcaption>
            </div>
          </figure>

          <div className="order-1 lg:order-2">
            <p style={eyebrowStyle}>Ons verhaal</p>

            <h2
              className="mt-4"
              style={{
                fontFamily: SERIF,
                fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
                fontWeight: 400,
                color: TEXT,
                lineHeight: 1.2,
              }}
            >
              Sinds 2004 koken aan de{" "}
              <em style={{ color: GOLD, fontStyle: "italic" }}>Grote Markt</em>
            </h2>

            <p className="mt-7" style={{ color: MUTED, lineHeight: 1.8, fontSize: "0.95rem" }}>
              Pieter Verhagen opende Restaurant De Waag in 2004. Hij staat nog
              steeds zelf in de keuken en bepaalt wat er op de kaart komt.
            </p>

            <p className="mt-4" style={{ color: MUTED, lineHeight: 1.8, fontSize: "0.95rem" }}>
              Veel gasten komen al jaren terug. Reserveer voor zaterdagavond
              daarom een paar dagen vooruit.
            </p>

            <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-5">
              {feiten.map((f) => (
                <div key={f.label}>
                  <dt style={{ fontSize: "0.74rem", color: FAINT }}>{f.label}</dt>
                  <dd style={{ fontFamily: SERIF, fontSize: "1.7rem", color: GOLD, lineHeight: 1.2 }}>
                    {f.waarde}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-9" style={{ fontSize: "0.85rem", color: FAINT }}>
              Pieter Verhagen, chef en eigenaar
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Reviews ────────────────────────────────────────────── */
function Reviews() {
  const reviews = [
    {
      naam: "Marieke B.",
      datum: "April 2025",
      aanleiding: "Jubileumdiner",
      tekst:
        "We vierden ons jubileum hier met zes mensen. De entrecôte was zoals we hadden gevraagd en de bediening liet ons met rust waar dat kon.",
    },
    {
      naam: "Thomas J.",
      datum: "Maart 2025",
      aanleiding: "Zakelijk diner",
      tekst:
        "Zakelijk diner met vier collega's. De vegetarische pasta was goed gevuld en kwam snel. Het is er rustig genoeg om te praten.",
    },
    {
      naam: "Fatima E.",
      datum: "Mei 2025",
      aanleiding: "Verjaardag",
      tekst:
        "Ik zei bij het reserveren dat ik jarig was. Bij de crème brûlée stond een kaarsje, zonder dat ik er nog iets over hoefde te zeggen.",
    },
  ];

  const kaart = (review: (typeof reviews)[number], groot: boolean) => (
    <div
      key={review.naam}
      className="p-8 flex flex-col gap-5 flex-1"
      style={{ borderBottom: `1px solid ${LINE}` }}
    >
      <div className="flex items-center justify-between gap-3">
        <Sterren />
        <span style={{ fontSize: "0.72rem", color: FAINT }}>{review.aanleiding}</span>
      </div>
      <p
        style={{
          color: groot ? TEXT : MUTED,
          fontFamily: groot ? SERIF : undefined,
          fontSize: groot ? "1.55rem" : "0.92rem",
          lineHeight: groot ? 1.55 : 1.75,
        }}
      >
        {review.tekst}
      </p>
      <p className="mt-auto" style={{ fontSize: "0.8rem", color: FAINT }}>
        <span style={{ color: TEXT, fontWeight: 500 }}>{review.naam}</span>, {review.datum}, Google
      </p>
    </div>
  );

  return (
    <section className="py-24 px-6" style={{ borderTop: `1px solid ${LINE}` }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <h2
            style={{
              fontFamily: SERIF,
              fontSize: "clamp(1.9rem, 4vw, 2.8rem)",
              fontWeight: 400,
              color: TEXT,
            }}
          >
            Wat gasten schrijven
          </h2>
          <div className="flex items-center gap-4">
            <span style={{ fontFamily: SERIF, fontSize: "2.4rem", color: GOLD, lineHeight: 1 }}>
              4,8
            </span>
            <div className="flex flex-col gap-1">
              <Sterren size={12} />
              <span style={{ fontSize: "0.76rem", color: FAINT }}>312 beoordelingen op Google</span>
            </div>
          </div>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-5"
          style={{ borderTop: `1px solid ${LINE}`, borderLeft: `1px solid ${LINE}`, borderRight: `1px solid ${LINE}` }}
        >
          <div className="lg:col-span-3 lg:border-r flex flex-col" style={{ borderColor: LINE }}>
            {kaart(reviews[0], true)}
          </div>
          <div className="lg:col-span-2 flex flex-col">
            {kaart(reviews[1], false)}
            {kaart(reviews[2], false)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Openingstijden ─────────────────────────────────────── */
function Openingstijden() {
  const tijden = [
    { dag: "Maandag en dinsdag", tijd: null },
    { dag: "Woensdag", tijd: "12:00 – 21:00" },
    { dag: "Donderdag", tijd: "12:00 – 21:30" },
    { dag: "Vrijdag", tijd: "12:00 – 22:00" },
    { dag: "Zaterdag", tijd: "11:30 – 22:00" },
    { dag: "Zondag", tijd: "11:30 – 20:30" },
  ];

  return (
    <section className="py-20 px-6" style={{ borderTop: `1px solid ${LINE}` }}>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5">
          <h2
            style={{
              fontFamily: SERIF,
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              fontWeight: 400,
              color: TEXT,
            }}
          >
            Openingstijden
          </h2>
          <p className="mt-4 max-w-sm" style={{ color: MUTED, fontSize: "0.93rem", lineHeight: 1.75 }}>
            Op zaterdagavond is het snel druk. Reserveer dan een paar dagen
            vooruit. Bij mooi weer is het terras op de Grote Markt open. Voor
            groepen vanaf 9 personen kunt u bellen.
          </p>
          <a
            href="#reserveren"
            className="inline-block mt-6"
            style={{
              touchAction: "manipulation",
              fontSize: "0.72rem",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              fontWeight: 700,
              color: "#0f0a06",
              background: GOLD,
              padding: "12px 26px",
              textDecoration: "none",
            }}
          >
            Reserveer
          </a>
        </div>

        <div className="lg:col-span-7" style={{ border: `1px solid ${LINE}` }}>
          {tijden.map((row, i) => (
            <div
              key={row.dag}
              className="flex items-center justify-between px-6 py-4 gap-4"
              style={{
                borderBottom: i < tijden.length - 1 ? "1px solid rgba(201,169,110,0.1)" : undefined,
              }}
            >
              <span style={{ fontSize: "0.9rem", color: row.tijd ? TEXT : FAINT }}>{row.dag}</span>
              <span style={{ fontSize: "0.9rem", color: row.tijd ? GOLD : FAINT }}>
                {row.tijd ?? "Gesloten"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Reserveren ─────────────────────────────────────────── */
function Reserveren() {
  return (
    <section
      id="reserveren"
      className="py-24 px-6"
      style={{ borderTop: `1px solid ${LINE}` }}
    >
      <div className="max-w-2xl mx-auto">
        <div className="mb-10">
          <h2
            style={{
              fontFamily: SERIF,
              fontSize: "clamp(1.9rem, 4vw, 2.8rem)",
              fontWeight: 400,
              color: TEXT,
            }}
          >
            Reserveer een tafel
          </h2>
          <p className="mt-3" style={{ color: MUTED, fontSize: "0.9rem", lineHeight: 1.7 }}>
            We bevestigen uw aanvraag binnen 2 uur per e-mail. Gratis
            annuleren kan tot 4 uur van tevoren.
          </p>
        </div>

        <div
          className="p-8 sm:p-10"
          style={{
            border: "1px solid rgba(201,169,110,0.2)",
            background: "rgba(201,169,110,0.03)",
          }}
        >
          <form action="/api/reservering" method="POST" className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="naam" style={labelStyle}>
                  Uw naam
                </label>
                <input
                  id="naam"
                  name="naam"
                  type="text"
                  required
                  placeholder="Jan de Vries"
                  className="w-full px-4 py-3"
                  style={fieldStyle}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" style={labelStyle}>
                  E-mailadres
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="jan@voorbeeld.nl"
                  className="w-full px-4 py-3"
                  style={fieldStyle}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="telefoon" style={labelStyle}>
                Telefoonnummer
              </label>
              <input
                id="telefoon"
                name="telefoon"
                type="tel"
                placeholder="06 12 34 56 78"
                className="w-full px-4 py-3"
                style={fieldStyle}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="datum" style={labelStyle}>
                  Datum
                </label>
                <input
                  id="datum"
                  name="datum"
                  type="date"
                  required
                  className="w-full px-4 py-3"
                  style={{ ...fieldStyle, colorScheme: "dark" }}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="personen" style={labelStyle}>
                  Aantal personen
                </label>
                <select
                  id="personen"
                  name="personen"
                  required
                  className="w-full px-4 py-3"
                  style={fieldStyle}
                >
                  <option value="">Kies</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "persoon" : "personen"}
                    </option>
                  ))}
                  <option value="9+">9 of meer personen</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="tijd" style={labelStyle}>
                Gewenste tijd
              </label>
              <select
                id="tijd"
                name="tijd"
                required
                className="w-full px-4 py-3"
                style={fieldStyle}
              >
                <option value="">Kies een tijd</option>
                <option value="12:00">12:00 (lunch)</option>
                <option value="12:30">12:30 (lunch)</option>
                <option value="18:00">18:00 (diner)</option>
                <option value="18:30">18:30 (diner)</option>
                <option value="19:00">19:00 (diner)</option>
                <option value="19:30">19:30 (diner)</option>
                <option value="20:00">20:00 (diner)</option>
                <option value="20:30">20:30 (diner)</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="opmerkingen" style={labelStyle}>
                Opmerkingen <span style={{ opacity: 0.7 }}>(optioneel)</span>
              </label>
              <textarea
                id="opmerkingen"
                name="opmerkingen"
                rows={3}
                placeholder="Allergieën, dieetwensen, een verjaardag"
                className="w-full px-4 py-3 resize-none"
                style={fieldStyle}
              />
            </div>

            <button
              type="submit"
              style={{
                touchAction: "manipulation",
                background: GOLD,
                color: "#0f0a06",
                padding: "15px 32px",
                fontSize: "0.72rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
                width: "100%",
                marginTop: 4,
              }}
            >
              Verstuur reserveringsaanvraag
            </button>
          </form>
        </div>

        <p className="mt-6" style={{ fontSize: "0.85rem", color: MUTED, lineHeight: 1.7 }}>
          Liever bellen? Dat kan op{" "}
          <a
            href="tel:+31575123456"
            style={{ touchAction: "manipulation", color: GOLD, textDecoration: "underline" }}
          >
            0575 12 34 56
          </a>
          . Uw gegevens gebruiken we alleen voor de reservering.
        </p>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────── */
function RestaurantFooter() {
  const kopStyle = {
    fontSize: "0.68rem",
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
    color: GOLD,
    marginBottom: 16,
  };

  return (
    <footer
      id="contact"
      className="py-16 px-6"
      style={{ borderTop: `1px solid ${LINE}`, background: "#0a0704" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div style={{ fontFamily: SERIF, marginBottom: 16 }}>
              <div style={{ fontSize: "1rem", letterSpacing: "0.12em", textTransform: "uppercase", color: TEXT }}>
                De Waag
              </div>
              <div style={{ fontSize: "0.62rem", letterSpacing: "0.2em", textTransform: "uppercase", color: GOLD, marginTop: 2 }}>
                Zutphen · Sinds 2004
              </div>
            </div>
            <p style={{ fontSize: "0.85rem", color: FAINT, lineHeight: 1.75 }}>
              Restaurant aan de Grote Markt in Zutphen, voor lunch en diner.
            </p>
          </div>

          <div>
            <h4 style={kopStyle}>Contact &amp; adres</h4>
            <ul className="flex flex-col gap-3" style={{ fontSize: "0.85rem", color: MUTED }}>
              <li>
                Grote Markt 8<br />
                7201 KL Zutphen
              </li>
              <li>
                <a
                  href="tel:+31575123456"
                  style={{ touchAction: "manipulation", color: MUTED, textDecoration: "none" }}
                >
                  0575 12 34 56
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@restaurantdewaag.nl"
                  style={{ touchAction: "manipulation", color: MUTED, textDecoration: "none" }}
                >
                  info@restaurantdewaag.nl
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={kopStyle}>Openingstijden</h4>
            <ul className="flex flex-col gap-2" style={{ fontSize: "0.85rem" }}>
              {[
                { dag: "Ma – Di", tijd: "Gesloten" },
                { dag: "Woensdag", tijd: "12:00 – 21:00" },
                { dag: "Donderdag", tijd: "12:00 – 21:30" },
                { dag: "Vrijdag", tijd: "12:00 – 22:00" },
                { dag: "Zaterdag", tijd: "11:30 – 22:00" },
                { dag: "Zondag", tijd: "11:30 – 20:30" },
              ].map((row) => (
                <li key={row.dag} className="flex justify-between gap-4">
                  <span style={{ color: MUTED }}>{row.dag}</span>
                  <span style={{ color: row.tijd === "Gesloten" ? FAINT : MUTED }}>{row.tijd}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={kopStyle}>Bedrijfsgegevens</h4>
            <ul className="flex flex-col gap-2" style={{ fontSize: "0.84rem", color: FAINT }}>
              <li>KvK: 12 34 56 78</li>
              <li>BTW: NL000000000B01</li>
              <li className="pt-1">
                <a href="#" style={{ touchAction: "manipulation", color: FAINT, textDecoration: "none" }}>
                  Privacybeleid
                </a>
              </li>
              <li>
                <a href="#" style={{ touchAction: "manipulation", color: FAINT, textDecoration: "none" }}>
                  Algemene voorwaarden
                </a>
              </li>
            </ul>

            <div className="mt-6 pt-4" style={{ borderTop: `1px solid ${LINE}` }}>
              <p style={{ fontSize: "0.75rem", color: FAINT }}>
                Website door{" "}
                <Link
                  href="/"
                  style={{ touchAction: "manipulation", color: GOLD, textDecoration: "none", fontWeight: 600 }}
                >
                  Lifegix
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: `1px solid ${LINE}`, fontSize: "0.75rem", color: FAINT }}
        >
          <span>© {new Date().getFullYear()} Restaurant De Waag. Alle rechten voorbehouden.</span>
          <span>Open van woensdag tot en met zondag</span>
        </div>
      </div>
    </footer>
  );
}
