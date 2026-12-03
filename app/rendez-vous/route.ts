import { getCalendlyUrl } from "@/lib/booking-link";

/** /rendez-vous (sans JavaScript) : renvoie vers le lien Calendly réglé dans l'admin ; sans lien, réponse vide (la page ne change pas) */
export async function GET() {
  const url = await getCalendlyUrl();
  return url ? Response.redirect(url, 307) : new Response(null, { status: 204 });
}
