// Zet een klant in de Notion-klantenlijst op "Live" zodra het abonnement geactiveerd wordt.
// Faalt bewust zacht: het abonnement is dan al aangemaakt, dus een Notion-fout mag niets blokkeren.

const NOTION_DB_ID = "fe296bbb-465c-4506-9df2-c1e92ef6c8b7";

type FetchFn = typeof fetch;

function headers(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    "Notion-Version": "2022-06-28",
  };
}

export async function zetKlantLive(
  email: string,
  maandBedrag: number,
  token: string | undefined = process.env.NOTION_API_KEY,
  fetchFn: FetchFn = fetch
): Promise<boolean> {
  if (!token || !email) return false;
  try {
    const zoek = await fetchFn(`https://api.notion.com/v1/databases/${NOTION_DB_ID}/query`, {
      method: "POST",
      headers: headers(token),
      body: JSON.stringify({ filter: { property: "E-mail", email: { equals: email } } }),
    });
    if (!zoek.ok) return false;
    const data = await zoek.json();
    const pagina = data.results?.[0];
    if (!pagina) return false;

    const props: Record<string, unknown> = {
      Status: { select: { name: "✅ Live" } },
      Abonnement: { checkbox: true },
    };
    if (Number.isFinite(maandBedrag)) props["Maandelijks bedrag"] = { number: maandBedrag };

    const update = await fetchFn(`https://api.notion.com/v1/pages/${pagina.id}`, {
      method: "PATCH",
      headers: headers(token),
      body: JSON.stringify({ properties: props }),
    });
    return update.ok;
  } catch (err) {
    console.error("Notion bijwerken (abonnement geactiveerd) mislukt:", err);
    return false;
  }
}
