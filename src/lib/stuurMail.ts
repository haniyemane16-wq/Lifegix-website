import type { Resend } from "resend";

type Opties = Parameters<Resend["emails"]["send"]>[0];

// Resend gooit bij een mislukte verzending geen fout, maar geeft { error } terug.
// Zonder deze controle zou een mislukte mail als gelukt gelden.
export async function stuurMail(resend: Resend, opties: Opties): Promise<void> {
  const { error } = await resend.emails.send(opties);
  if (error) throw new Error(`Mail versturen mislukt: ${error.message}`);
}
