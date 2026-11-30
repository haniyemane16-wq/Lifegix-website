import createMollieClient from "@mollie/api-client";
import { normaliseerEmail } from "./inlogCode";
import type { Poorten } from "./klantVerwijderen";

// Echte koppelingen met Mollie, Notion en Moneybird voor klantVerwijderen.ts.
// Alleen op de server gebruiken.

// Zelfde database als in /api/checkout/webhook (de Notion-klantenlijst).
const NOTION_DB_ID = "fe296bbb-465c-4506-9df2-c1e92ef6c8b7";

function notionKoppen() {
  return {
    Authorization: `Bearer ${process.env.NOTION_API_KEY}`,
    "Content-Type": "application/json",
    "Notion-Version": "2022-06-28",
  };
}

async function moneybird(pad: string, methode = "GET"): Promise<unknown> {
  const res = await fetch(`https://moneybird.com/api/v2/${pad}`, {
    method: methode,
    headers: { Authorization: `Bearer ${process.env.MONEYBIRD_API_TOKEN}`, "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`Moneybird ${methode} ${pad}: ${res.status}`);
  if (res.status === 204) return null;
  const tekst = await res.text();
  return tekst ? JSON.parse(tekst) : null;
}

async function moneybirdAdministratie(): Promise<string> {
  const lijst = (await moneybird("administrations")) as { id: string | number }[] | null;
  if (!lijst?.[0]) throw new Error("Geen Moneybird-administratie gevonden");
  return String(lijst[0].id);
}

export function echtePoorten(): Poorten {
  const mollie = () => createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });
  return {
    async zoekMollie(email) {
      const gezocht = normaliseerEmail(email);
      const client = mollie();
      const gevonden: { id: string; naam: string; lopendeAbonnementen: number }[] = [];
      let pagina = await client.customers.page({ limit: 250 });
      for (let i = 0; i < 40 && pagina; i++) {
        for (const k of pagina) {
          if (k.email && normaliseerEmail(k.email) === gezocht) {
            const subs = await client.customerSubscriptions.page({ customerId: k.id });
            const lopend = Array.from(subs).filter((s) => s.status === "active" || s.status === "pending").length;
            gevonden.push({ id: k.id, naam: k.name ?? "(geen naam)", lopendeAbonnementen: lopend });
          }
        }
        pagina = pagina.nextPage ? await pagina.nextPage() : (null as never);
      }
      return gevonden;
    },
    async zoekNotion(email) {
      const res = await fetch(`https://api.notion.com/v1/databases/${NOTION_DB_ID}/query`, {
        method: "POST",
        headers: notionKoppen(),
        body: JSON.stringify({ filter: { property: "E-mail", email: { equals: email } } }),
      });
      if (!res.ok) throw new Error(`Notion zoeken: ${res.status}`);
      const data = (await res.json()) as { results: { id: string; properties: Record<string, { title?: { plain_text: string }[] }> }[] };
      return data.results.map((r) => ({
        id: r.id,
        titel: r.properties["Bedrijfsnaam"]?.title?.map((t) => t.plain_text).join("") ?? "",
      }));
    },
    async zoekMoneybird(email) {
      const admin = await moneybirdAdministratie();
      const contacten = ((await moneybird(`${admin}/contacts?query=${encodeURIComponent(email)}`)) ?? []) as {
        id: string | number;
        company_name?: string;
        firstname?: string;
        lastname?: string;
        email?: string;
      }[];
      const gezocht = normaliseerEmail(email);
      const uit = [];
      for (const c of contacten) {
        if (!c.email || normaliseerEmail(c.email) !== gezocht) continue;
        const facturen = ((await moneybird(`${admin}/sales_invoices?filter=contact_id:${c.id}`)) ?? []) as unknown[];
        uit.push({
          id: String(c.id),
          naam: c.company_name || [c.firstname, c.lastname].filter(Boolean).join(" ") || String(c.id),
          facturen: facturen.length,
        });
      }
      return uit;
    },
    async verwijderMollie(id) {
      await mollie().customers.delete(id);
    },
    async archiveerNotion(id) {
      const res = await fetch(`https://api.notion.com/v1/pages/${id}`, {
        method: "PATCH",
        headers: notionKoppen(),
        body: JSON.stringify({ archived: true }),
      });
      if (!res.ok) throw new Error(`Notion archiveren: ${res.status}`);
    },
    async verwijderMoneybird(id) {
      const admin = await moneybirdAdministratie();
      await moneybird(`${admin}/contacts/${id}`, "DELETE");
    },
  };
}
