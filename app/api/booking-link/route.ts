import { getCalendlyUrl } from "@/lib/booking-link";

/** lien Calendly réglé dans l'admin, lu par la fenêtre de prise de rendez-vous (components/CalendlyPopup.tsx) */
export async function GET() {
  return Response.json({ url: await getCalendlyUrl() }, { headers: { "Cache-Control": "no-store" } });
}
