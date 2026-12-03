import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { maintenanceOn as envMaintenance } from "@/lib/preview";

/**
 * Interrupteur « Site en maintenance » réglé dans l'admin (tableau de bord), gardé dans la table settings.
 * - Réglage « on » / « off » en base : il décide.
 * - Pas de réglage, ou base injoignable : la variable MAINTENANCE du serveur décide (voir lib/preview.ts).
 * Lu par le proxy à chaque page : valeur gardée 10 s en mémoire pour ne pas interroger la base à chaque requête.
 */
export const MAINTENANCE_KEY = "site.maintenance";
const TTL = 10_000;

const g = globalThis as unknown as { __tcMaint?: { v: boolean | null; at: number } };

/** réglage de l'admin : true / false, ou null s'il n'a jamais été touché (ou si la base ne répond pas) */
export async function maintenanceSetting(): Promise<boolean | null> {
  const c = g.__tcMaint;
  if (c && Date.now() - c.at < TTL) return c.v;
  let v: boolean | null = null;
  try {
    const [row] = await db.select().from(schema.settings).where(eq(schema.settings.key, MAINTENANCE_KEY)).limit(1);
    v = row?.value === "on" ? true : row?.value === "off" ? false : null;
  } catch {
    v = null;
  }
  g.__tcMaint = { v, at: Date.now() };
  return v;
}

/** le site public est-il en maintenance ? */
export async function isMaintenance() {
  return (await maintenanceSetting()) ?? envMaintenance();
}

/** après un changement dans l'admin : relire tout de suite */
export function clearMaintenanceCache() {
  g.__tcMaint = undefined;
}
