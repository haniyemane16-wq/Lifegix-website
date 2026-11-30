# LifeGix — huisstijl

Vaste merkelementen, zodat kleuren en logo overal consistent blijven (website, Google Bedrijfsprofiel, social media, offertes, e-mailhandtekening).

## Kleurenpalet

| Naam | Hex | Gebruik |
|---|---|---|
| Achtergrond (donker) | `#0a0a0f` | Hoofdachtergrond site, logo-achtergrond |
| Tekst (licht) | `#ededed` | Hoofdtekst op donkere achtergrond |
| Violet 400 (accent) | `#a78bfa` | "gix" in het logo, links, accenten |
| Violet 500 | `#8b5cf6` | Glow/schaduw-effecten, borders |
| Violet 600 | `#7c3aed` | Knoppen ("Gratis gesprek", CTA's) |

## Extra kleuren (uit Canva "Merkmateriaal")

Naast de paarse kernkleuren hierboven staan er in het Canva-merkmateriaal van LifeGix ook een groen en oranje accent, gebruikt voor social-media-ontwerpen. Exacte hex-waarden hieronder zijn een benadering op basis van het scherm — klik in Canva op de kleurswatch zelf voor de exacte hex als je die 1-op-1 moet overnemen.

| Naam | Indicatieve hex | Gebruik |
|---|---|---|
| Lavendel (licht paars) | `#e0d4ff` (indicatief) | Lichte achtergrondvlakken, subtiele accenten |
| Slate (blauwgrijs) | `#64748b` (indicatief) | Neutrale accenten naast paars |
| Groen | `#10b981` (indicatief) | Prijs/actie-highlights, positieve accenten (bv. kortingsprijs) |
| Oranje | `#f97316` (indicatief) | CTA-accenten op social media |

## Logo

Beeldmerk: een **L van 3 × 3 blokken** met een paars vierkant in de hoek rechtsboven. De balk van de L, de voet, het vierkant en beide gaten zijn precies 1 blok groot (33,33% van de breedte), zodat het gat links en het gat onder altijd even groot zijn. Het vierkant heeft de merkkleur `#a78bfa`, de L is `#ededed` op donker of `#0a0a0f` op licht.

Naamlogo: beeldmerk + **Life** (wit) + **gix** (violet) in Geist Sans Bold (letters als vectorpad, dus zonder lettertype te gebruiken). In de site staat het beeldmerk in `/src/app/_components/LogoMark.tsx`, gebruikt in `Navbar.tsx` en `Footer.tsx`.

Favicon: het beeldmerk op donkere achtergrond, zie `/public/favicon.svg`, `/src/app/favicon.ico` en `/src/app/apple-icon.png`.

Richtlijnen: laat rondom het beeldmerk minstens 1 blok vrij. Gebruik het beeldmerk niet kleiner dan 16 pixels. Voor een profielfoto (rond uitgesneden) neemt het merk ongeveer 54% van het vlak in.

### Bestanden in deze map

SVG is de bron; PNG is een export daarvan.

- `logo-mark.svg` / `logo-mark-light.svg`: alleen het beeldmerk, transparant (lichte of donkere L).
- `logo-icon-dark.svg` / `.png` (512×512): beeldmerk op een vlak donker vierkant. Gebruik: profielfoto's (WhatsApp, social media).
- `logo-icon-light.svg` / `.png` (512×512): idem op wit. Gebruik: Google Bedrijfsprofiel, documenten.
- `logo-wordmark-dark.svg` / `.png` (1200×360): beeldmerk + naam op donker. Gebruik: headers, presentaties.
- `logo-wordmark-transparent.svg` / `.png`: beeldmerk + naam met lichte tekst, transparant. Gebruik: over foto's of donkere vlakken.
- `logo-wordmark-light.svg` / `.png`: beeldmerk + naam met donkere tekst op wit.
- `logo-wordmark-transparent-dark-text.svg`: beeldmerk + naam met donkere tekst, transparant. Gebruik: e-mailhandtekening, documenten.

## Lettertype

Website: **Geist Sans** (`--font-geist-sans`, via `next/font`).
