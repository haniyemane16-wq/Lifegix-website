import { NextRequest, NextResponse } from "next/server";
import createMollieClient from "@mollie/api-client";
import { Resend } from "resend";
import { bevestigingKlant, meldingNieuweBetaling } from "@/lib/bestelMails";

export const dynamic = "force-dynamic";

const TO_EMAIL = "lifegix.contact@gmail.com";
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://lifegix.nl";

const PAKKET_LABEL: Record<string, string> = {
  visitekaartje: "Website Visitekaartje",
  starter:      "Website Starter",
  business:     "Website Business",
  ai_faq:       "FAQ Chatbot",
  ai_leads:     "Leadopvolging Agent",
  ai_afspraken: "Afspraakplanning Agent",
  ai_volledig:  "Volledige AI Agent",
  test:         "Testbetaling",
  test_sub:     "Testbetaling + Abonnement",
};

const NOTION_DB_ID = "fe296bbb-465c-4506-9df2-c1e92ef6c8b7";

const PAKKET_NAAR_NOTION: Record<string, string> = {
  visitekaartje: "Website Visitekaartje",
  starter:      "Website Starter",
  business:     "Website Business",
  ai_faq:       "AI FAQ",
  ai_leads:     "AI Leads",
  ai_afspraken: "AI Afspraken",
  ai_volledig:  "AI Volledig",
};

/**
 * Bepaalt het weergave-pakket (bijv. "AI FAQ" of "Bundel Starter") zoals dat
 * ook in de Notion-CRM wordt gebruikt. Wordt zowel voor de Notion-kolom
 * "Pakket" gebruikt als voor de `pakket`-queryparam op de onboarding-link,
 * zodat de DPA-pagina daar de juiste sub-verwerkers op kan baseren.
 */
function bepaalWeergavePakket(pakket: string, aiAgent: boolean): string | null {
  let notionPakket = PAKKET_NAAR_NOTION[pakket] ?? null;
  if (aiAgent && (pakket === "starter" || pakket === "business")) {
    notionPakket = pakket === "starter" ? "Bundel Starter" : "Bundel Business";
  }
  return notionPakket;
}

/* ─── Notion helper ─────────────────────────────────────── */

async function addNotionKlant(data: {
  naam: string;
  bedrijf: string;
  email: string;
  telefoon: string;
  pakket: string;
  aiAgent: boolean;
  eenmalig: number;
  maandelijks: number;
  mollieKlantId?: string;
  moneybirdFactuurId?: string;
  referral?: string;
}) {
  const token = process.env.NOTION_API_KEY;
  if (!token) { console.warn("⚠️ NOTION_API_KEY niet ingesteld"); return; }

  // Pakket label bepalen
  const notionPakket = bepaalWeergavePakket(data.pakket, data.aiAgent);

  const properties: Record<string, unknown> = {
    "Bedrijfsnaam":        { title: [{ text: { content: data.bedrijf || data.naam } }] },
    "Contactpersoon":      { rich_text: [{ text: { content: data.naam } }] },
    "E-mail":              { email: data.email },
    "Telefoon":            data.telefoon ? { phone_number: data.telefoon } : undefined,
    "Eenmalig bedrag":     { number: data.eenmalig },
    "Maandelijks bedrag":  { number: data.maandelijks },
    "Abonnement":          { checkbox: data.maandelijks > 0 },
    "Status":              { select: { name: "🔨 In bouw" } },
    "Klant sinds":         { date: { start: new Date().toISOString().split("T")[0] } },
    "Mollie klant ID":     data.mollieKlantId ? { rich_text: [{ text: { content: data.mollieKlantId } }] } : undefined,
    "Moneybird factuur ID": data.moneybirdFactuurId ? { rich_text: [{ text: { content: data.moneybirdFactuurId } }] } : undefined,
    "Geworven door":       data.referral ? { rich_text: [{ text: { content: data.referral } }] } : undefined,
  };
  if (notionPakket) properties["Pakket"] = { select: { name: notionPakket } };

  // Verwijder undefined velden
  Object.keys(properties).forEach(k => properties[k] === undefined && delete properties[k]);

  const res = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
      "Notion-Version": "2022-06-28",
    },
    body: JSON.stringify({ parent: { database_id: NOTION_DB_ID }, properties }),
  });

  if (!res.ok) {
    console.error("Notion klant aanmaken mislukt:", res.status, await res.text());
  } else {
    console.log(`✅ Notion klant aangemaakt: ${data.bedrijf || data.naam}`);
  }
}

/* ─── Moneybird helpers ─────────────────────────────────── */

async function moneybirdFetch(path: string, method = "GET", body?: object) {
  const token = process.env.MONEYBIRD_API_TOKEN;
  if (!token) return null;

  const res = await fetch(`https://moneybird.com/api/v2/${path}`, {
    method,
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    console.error(`Moneybird ${method} ${path} failed:`, res.status, await res.text());
    return null;
  }
  return res.json();
}

async function getAdministrationId(): Promise<string | null> {
  const admins = await moneybirdFetch("administrations");
  if (!admins || !admins[0]) return null;
  return String(admins[0].id);
}

async function findOrCreateContact(adminId: string, naam: string, bedrijf: string, email: string, telefoon: string) {
  const results = await moneybirdFetch(`${adminId}/contacts?query=${encodeURIComponent(email)}`);
  if (results && results.length > 0) return results[0].id;

  const nameParts = naam.trim().split(" ");
  const firstname = nameParts[0] ?? naam;
  const lastname = nameParts.slice(1).join(" ") || "";

  const contact = await moneybirdFetch(`${adminId}/contacts`, "POST", {
    contact: {
      company_name: bedrijf || naam,
      firstname,
      lastname,
      email,
      phone: telefoon || "",
    },
  });
  return contact?.id ?? null;
}

async function createInvoice(
  adminId: string,
  contactId: string,
  beschrijving: string,
  bedrag: string,
  referentie: string
) {
  const today = new Date().toISOString().split("T")[0];

  return moneybirdFetch(`${adminId}/sales_invoices`, "POST", {
    sales_invoice: {
      contact_id: contactId,
      invoice_date: today,
      reference: referentie,
      send_method: "email",
      details_attributes: [
        {
          description: beschrijving,
          price: bedrag,
          amount: "1",
          tax_rate_id: null,
        },
      ],
    },
  });
}

async function markAsOpen(adminId: string, invoiceId: string) {
  return moneybirdFetch(`${adminId}/sales_invoices/${invoiceId}/send_invoice`, "PATCH", {
    sales_invoice_sending: {
      delivery_method: "Manual",
    },
  });
}

async function registerPayment(adminId: string, invoiceId: string, bedrag: string) {
  const today = new Date().toISOString().split("T")[0];
  return moneybirdFetch(`${adminId}/sales_invoices/${invoiceId}/register_payment`, "PATCH", {
    payment: {
      payment_date: today,
      price: bedrag,
    },
  });
}

async function sendInvoice(adminId: string, invoiceId: string, email: string, naam: string) {
  return moneybirdFetch(`${adminId}/sales_invoices/${invoiceId}/send_invoice`, "PATCH", {
    sales_invoice_sending: {
      delivery_method: "Email",
      email_address: email,
      email_message: `Beste ${naam},\n\nHartelijk dank voor je bestelling bij LifeGix! In de bijlage vind je de betaalde factuur.\n\nMet vriendelijke groet,\nHanibal, LifeGix`,
    },
  });
}

/* ─── Webhook handler ───────────────────────────────────── */

export async function POST(req: NextRequest) {
  const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });
  const resend = new Resend(process.env.RESEND_API_KEY);

  // ── Parse webhook body ──
  let id: string;
  try {
    const body = await req.text();
    const params = new URLSearchParams(body);
    id = params.get("id") ?? "";
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }

  if (!id) return new NextResponse(null, { status: 200 });

  // ── Haal payment op ──
  let payment;
  try {
    payment = await mollie.payments.get(id);
  } catch (err) {
    console.error("Mollie get payment error:", err);
    return new NextResponse(null, { status: 200 });
  }

  // Altijd 200 teruggeven aan Mollie, ook als betaling niet afgerond is
  if (payment.status !== "paid") return new NextResponse(null, { status: 200 });

  // ── Bepaal of dit een eerste of herhalende betaling is ──
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sequenceType = (payment as any).sequenceType ?? "oneoff";
  const isHerhaalbetaling = sequenceType === "recurring";

  // Bij herhalende SEPA-afschrijvingen: geen mail, factuur of abonnement aanmaken
  if (isHerhaalbetaling) {
    console.log(`ℹ️ Herhaalbetaling ontvangen voor payment ${id} — geen actie nodig`);
    return new NextResponse(null, { status: 200 });
  }

  // Vanaf hier: alleen eerste betalingen of losse betalingen
  const meta = payment.metadata as Record<string, string>;
  const {
    naam,
    bedrijf,
    email,
    telefoon,
    pakket,
    aiAgent,
    maandelijksBedrag,
    beschrijving: metaBeschrijving,
    iban,
    referral,
  } = meta;

  const pakketLabel = PAKKET_LABEL[pakket] ?? pakket;
  const aiLabel = aiAgent === "true" ? " + AI Agent (bundelkorting)" : "";
  const beschrijving = metaBeschrijving || `${pakketLabel}${aiLabel}`;
  const maandelijks = parseFloat(maandelijksBedrag ?? "0");
  // Weergave-pakket voor de onboarding-link, zodat de DPA-pagina daar de
  // juiste sub-verwerkers (AI-gerelateerd of niet) op kan baseren.
  const weergavePakket = bepaalWeergavePakket(pakket, aiAgent === "true") ?? pakket ?? "";

  // ── Abonnement aanmaken via IBAN (Copilot approach: klant vult IBAN in formulier) ──
  let mollieKlantId: string | undefined;
  if (maandelijks > 0 && iban) {
    try {
      // Stap 1: Mollie klant aanmaken
      const customer = await mollie.customers.create({ name: naam, email });
      const customerId = customer.id;
      mollieKlantId = customerId;

      // Stap 2: SEPA mandaat aanmaken met IBAN
      const nameParts = naam.trim().split(" ");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (mollie.customerMandates as any).create({
        customerId,
        method: "directdebit",
        consumerName: naam,
        consumerAccount: iban,
        signatureDate: new Date().toISOString().split("T")[0],
      });
      console.log(`✅ SEPA mandaat aangemaakt voor ${naam}`);

      // Subscription wordt NIET automatisch aangemaakt.
      // Conform voorwaarden: abonnement start 1 maand na oplevering.
      // Start het abonnement handmatig via /admin nadat de website is opgeleverd.
      console.log(`✅ Klant + mandaat aangemaakt voor ${naam} (${customerId}) — abonnement start na oplevering`);
      void nameParts;
    } catch (err: unknown) {
      const e = err as Record<string, unknown>;
      console.error("Abonnement error:", JSON.stringify({
        message: e?.message ?? String(err),
        statusCode: e?.statusCode,
        detail: e?.detail,
      }));
    }
  } else if (maandelijks > 0 && !iban) {
    console.warn("⚠️ Geen IBAN in metadata — abonnement overgeslagen");
  }

  // ── Bevestigingsmail naar klant + melding aan Hanibal ──
  const mailGegevens = {
    naam, email, bedrijf, telefoon, beschrijving, weergavePakket, maandelijks,
    betaald: payment.amount.value, referral, mollieKlantId,
  };
  try {
    const m = bevestigingKlant(mailGegevens, BASE_URL, TO_EMAIL);
    await resend.emails.send({
      from: "Lifegix <hanibal@lifegix.nl>",
      to: email,
      replyTo: TO_EMAIL,
      subject: m.subject,
      html: m.html,
    });
  } catch (err) {
    console.error("Resend bevestigingsmail error:", err);
  }

  try {
    const m = meldingNieuweBetaling(mailGegevens);
    await resend.emails.send({
      from: "Lifegix Bestellingen <hanibal@lifegix.nl>",
      to: TO_EMAIL,
      subject: m.subject,
      html: m.html,
    });
  } catch (err) {
    console.error("Resend notificatie error:", err);
  }

  // ── Moneybird factuur ──
  let moneybirdFactuurId: string | undefined;
  try {
    const adminId = await getAdministrationId();
    if (adminId) {
      const contactId = await findOrCreateContact(adminId, naam, bedrijf, email, telefoon);
      if (contactId) {
        const invoice = await createInvoice(
          adminId,
          contactId,
          beschrijving,
          payment.amount.value,
          `Bestelling lifegix.nl — ${naam}`
        );
        if (invoice?.id) {
          await markAsOpen(adminId, invoice.id);
          await registerPayment(adminId, invoice.id, payment.amount.value);
          await sendInvoice(adminId, invoice.id, email, naam);
          moneybirdFactuurId = String(invoice.id);
          console.log("✅ Moneybird factuur aangemaakt:", invoice.id);
        }
      }
    }
  } catch (err) {
    console.error("Moneybird factuur error:", err);
  }

  // ── Notion CRM ──
  if (true) {
    try {
      await addNotionKlant({
        naam,
        bedrijf,
        email,
        telefoon,
        pakket,
        aiAgent: meta.aiAgent === "true",
        eenmalig: parseFloat(payment.amount.value),
        maandelijks,
        mollieKlantId,
        moneybirdFactuurId,
        referral,
      });
    } catch (err) {
      console.error("Notion CRM error:", err);
    }
  }

  return new NextResponse(null, { status: 200 });
}
