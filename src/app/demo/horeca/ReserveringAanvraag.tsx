"use client";

import { useState } from "react";

/* Kleuren van De Waag (zelfde als in page.tsx) */
const GOLD = "#c9a96e";
const TEXT = "#e8ddd0";
const MUTED = "rgba(232,221,208,0.66)";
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

// Demo: het formulier verstuurt niets. Het laat alleen zien wat de gast daarna ziet.
export default function ReserveringAanvraag() {
  const [naam, setNaam] = useState<string | null>(null);

  function verstuur(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setNaam(String(data.get("naam") ?? ""));
  }

  if (naam !== null) {
    return (
      <div className="text-center" style={{ padding: "24px 0" }}>
        <h3 style={{ fontFamily: SERIF, fontSize: "1.6rem", color: TEXT, marginBottom: 12 }}>
          Bedankt{naam ? `, ${naam}` : ""}
        </h3>
        <p style={{ color: MUTED, lineHeight: 1.7, maxWidth: 420, margin: "0 auto" }}>
          Uw aanvraag is bij ons binnen. U krijgt zo snel mogelijk een bevestiging per e-mail.
        </p>
        <p
          style={{
            marginTop: 20,
            fontSize: "0.8rem",
            color: MUTED,
            border: "1px solid rgba(201,169,110,0.22)",
            padding: "10px 14px",
            display: "inline-block",
          }}
        >
          Dit is een demo van Lifegix: er is niets verstuurd. Bij een echt restaurant komt de aanvraag nu in
          de mail van het restaurant.
        </p>
        <div style={{ marginTop: 20 }}>
          <button
            type="button"
            onClick={() => setNaam(null)}
            style={{
              touchAction: "manipulation",
              background: "transparent",
              color: GOLD,
              border: `1px solid ${GOLD}`,
              padding: "10px 22px",
              fontSize: "0.72rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Nog een aanvraag doen
          </button>
        </div>
      </div>
    );
  }

  return (
          <form onSubmit={verstuur} className="flex flex-col gap-5">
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
  );
}
