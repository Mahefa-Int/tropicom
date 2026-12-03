import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";

/**
 * Lien de prise de rendez-vous (Calendly), réglé dans admin → Rendez-vous.
 * Tous les boutons « Demander un diagnostic », « Réserver un créneau », « Prendre rendez-vous » mènent à /rendez-vous :
 * components/CalendlyPopup.tsx les ouvre en fenêtre ; sans JavaScript, /rendez-vous
 * redirige vers ce lien. Sans lien, les boutons ne font rien.
 * La prise de rendez-vous intégrée (components/Booking.tsx) est désactivée pour le moment.
 */
export const CALENDLY_KEY = "booking.calendlyUrl";

export async function getCalendlyUrl(): Promise<string> {
  try {
    const [row] = await db.select().from(schema.settings).where(eq(schema.settings.key, CALENDLY_KEY)).limit(1);
    return row?.value ?? "";
  } catch {
    return "";
  }
}
