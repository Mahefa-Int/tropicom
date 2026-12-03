import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { eq } from "drizzle-orm";
import path from "node:path";
import { readFile } from "node:fs/promises";
import { db, schema } from "@/lib/db";
import { LOGO_CID } from "@/lib/mail-templates";

/**
 * Envoi d'e-mails (confirmations de rendez-vous). Facultatif : sans réglage SMTP, rien n'est envoyé
 * (les rendez-vous sont quand même enregistrés et visibles dans admin → Rendez-vous).
 *
 * Variables d'environnement :
 *   SMTP_HOST, SMTP_PORT (465 ou 587), SMTP_USER, SMTP_PASS
 *   MAIL_FROM  expéditeur affiché, ex. « Tropi'Com <admin@tropicomagency.com> » (par défaut SMTP_USER, ou noreply@tropicomagency.com avec sendmail)
 *   MAIL_TEAM  adresse qui reçoit les nouveaux rendez-vous et messages (par défaut admin@tropicomagency.com) ;
 *              remplacée par l'adresse réglée dans admin → Messages (« Adresse de réception »), si elle est remplie
 *   MAIL_TRANSPORT=sendmail  sans compte SMTP : envoi par le serveur lui-même (/usr/sbin/sendmail chez PlanetHoster).
 *              Pour des tests : ces e-mails risquent d'arriver en spam. Mettre MAIL_FROM.
 * Avec Google Workspace : SMTP_HOST=smtp.gmail.com, SMTP_PORT=465, SMTP_USER=admin@tropicomagency.com,
 * SMTP_PASS = « mot de passe d'application » du compte Google (Sécurité → Validation en deux étapes → Mots de passe des applications).
 */
const smtpReady = () => !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
const useSendmail = () => !smtpReady() && process.env.MAIL_TRANSPORT === "sendmail";
export const mailReady = () => smtpReady() || useSendmail();
export const TEAM_EMAIL_KEY = "mail.team";
const defaultTeamEmail = () => process.env.MAIL_TEAM || "admin@tropicomagency.com";

/** adresse(s) qui reçoivent les avis (séparées par des virgules) : réglage de l'admin, sinon MAIL_TEAM */
export async function teamEmail(): Promise<string> {
  try {
    const [row] = await db.select().from(schema.settings).where(eq(schema.settings.key, TEAM_EMAIL_KEY)).limit(1);
    if (row?.value) return row.value;
  } catch {}
  return defaultTeamEmail();
}

let transport: Transporter | undefined;
function getTransport() {
  if (!transport && useSendmail()) {
    transport = nodemailer.createTransport({ sendmail: true, newline: "unix", path: "/usr/sbin/sendmail" });
  }
  if (!transport) {
    const port = Number(process.env.SMTP_PORT || 465);
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transport;
}

/** logo joint aux mails HTML (lu une fois ; absent = mail envoyé sans logo plutôt que pas de mail) */
let logoBuf: Promise<Buffer | null> | undefined;
const logo = () =>
  (logoBuf ??= readFile(path.join(process.cwd(), "public/images/email/logo-tropicom.png"))
    // le dossier de lancement n'est pas toujours celui du site (PlanetHoster) : on le prend alors sur le site
    .catch(() => fetch("https://www.tropicomagency.com/images/email/logo-tropicom.png").then(async (r) => (r.ok ? Buffer.from(await r.arrayBuffer()) : null)))
    .catch(() => null));

type Mail = { to: string; subject: string; text: string; html?: string; replyTo?: string; ics?: string };

/** envoie un e-mail ; renvoie false (sans erreur) si l'envoi n'est pas configuré ou échoue */
export async function sendMail({ to, subject, text, html, replyTo, ics }: Mail) {
  if (!mailReady()) return false;
  try {
    await getTransport().sendMail({
      // sans MAIL_FROM : le compte SMTP, ou (envoi par le serveur) une adresse du domaine, signée DKIM par PlanetHoster —
      // l'adresse technique du serveur (…@node9-ca.n0c.com) est rejetée par Gmail
      from: process.env.MAIL_FROM || (smtpReady() ? `Tropi'Com <${process.env.SMTP_USER}>` : "Tropi'Com <noreply@tropicomagency.com>"),
      to,
      subject,
      text,
      html,
      replyTo,
      attachments: [
        // logo des mails HTML, intégré au message
        ...(html && (await logo()) ? [{ filename: "tropicom.png", content: (await logo())!, cid: LOGO_CID }] : []),
        ...(ics ? [{ filename: "rendez-vous-tropicom.ics", content: ics, contentType: "text/calendar; charset=utf-8; method=PUBLISH" }] : []),
      ],
    });
    return true;
  } catch (e) {
    console.error("E-mail non envoyé", e);
    return false;
  }
}
