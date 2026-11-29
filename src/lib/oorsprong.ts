// Extra bescherming tegen verzoeken vanaf andere websites (naast SameSite=Lax):
// bij een POST met Origin-header moet die bij onze eigen host horen.
export function zelfdeOorsprong(req: { headers: Headers }): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // geen browser-verzoek; een sessiecookie ontbreekt dan toch
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
