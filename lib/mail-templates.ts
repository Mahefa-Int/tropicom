/**
 * Modèles d'e-mails (HTML + texte brut). Mise en page en tableaux et styles en ligne : c'est ce que les
 * messageries (Gmail, Outlook, Apple Mail) affichent correctement. Polices système (DM Sans n'est pas chargée par Gmail).
 * Logo : public/images/email/logo-tropicom.png, joint au mail (cid) : il s'affiche sans être téléchargé depuis le site
 * (Gmail masque les images externes, par exemple dans les spams).
 */
const SITE = "https://www.tropicomagency.com";
/** identifiant du logo joint au mail (voir lib/mailer.ts) */
export const LOGO_CID = "logo@tropicomagency.com";
const C = { black: "#0b0b0b", gold: "#f7c227", magenta: "#de0b7d", text: "#1b1b1b", muted: "#6b6b6b", line: "#ececec", bg: "#f3f2ef" };
const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

/** échappe le texte saisi par le visiteur */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const nl2br = (s: string) => esc(s).replace(/\r?\n/g, "<br>");

function button(href: string, label: string, primary: boolean) {
  const bg = primary ? C.gold : "#ffffff";
  const border = primary ? C.gold : "#d6d6d6";
  return `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 10px 0;white-space:nowrap;padding:13px 22px;border:1px solid ${border};border-radius:999px;background:${bg};color:${C.black};font-family:${FONT};font-size:14px;font-weight:700;line-height:1;text-decoration:none;">${esc(label)}</a>`;
}

/** cadre commun : bandeau noir avec logo, carte blanche, pied de page */
function layout({ preheader, eyebrow, title, body }: { preheader: string; eyebrow: string; title: string; body: string }) {
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background:${C.bg};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.bg};">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
        <tr>
          <td style="background:${C.black};border-radius:20px 20px 0 0;padding:26px 32px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td><a href="${SITE}"><img src="cid:${LOGO_CID}" width="88" height="48" alt="Tropi'Com" style="display:block;border:0;"></a></td>
                <td align="right" style="font-family:${FONT};font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:${C.gold};">${esc(eyebrow)}</td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="height:4px;line-height:4px;font-size:0;background:${C.gold};">&nbsp;</td>
        </tr>
        <tr>
          <td style="background:#ffffff;border-radius:0 0 20px 20px;padding:32px;font-family:${FONT};color:${C.text};">
            <h1 style="margin:0 0 24px;font-family:${FONT};font-size:24px;line-height:1.25;font-weight:700;letter-spacing:-0.01em;color:${C.black};">${title}</h1>
            ${body}
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:20px 16px 0;font-family:${FONT};font-size:12px;line-height:1.6;color:${C.muted};">
            Tropi'Com Agency · Antananarivo, Madagascar<br>
            <a href="${SITE}" style="color:${C.muted};">tropicomagency.com</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

/** ligne « libellé : valeur » du tableau d'informations */
const row = (label: string, value: string) =>
  `<tr>
    <td valign="top" style="width:40%;padding:11px 12px 11px 0;border-bottom:1px solid ${C.line};font-family:${FONT};font-size:13px;color:${C.muted};">${esc(label)}</td>
    <td valign="top" style="padding:11px 0;border-bottom:1px solid ${C.line};font-family:${FONT};font-size:14px;font-weight:600;color:${C.text};">${value}</td>
  </tr>`;

export type ContactMail = {
  id?: number;
  name: string;
  email: string;
  phone: string;
  project: string;
  message: string;
  budget: string;
  priorities: string[];
  services: string[];
  source: string;
};

/** avis à l'équipe : nouveau message du formulaire Contact */
export function contactTeamMail(d: ContactMail) {
  const dash = "—";
  const first = d.name.split(" ")[0] || d.name;
  const date = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeStyle: "short", timeZone: "Indian/Antananarivo" }).format(new Date());
  const replyHref = `mailto:${d.email}?subject=${encodeURIComponent(`Re : votre message à Tropi'Com${d.project ? ` (${d.project})` : ""}`)}`;
  const adminHref = d.id ? `${SITE}/admin/messages/${d.id}` : `${SITE}/admin/messages`;
  const phoneDigits = d.phone.replace(/[^\d+]/g, "");

  const subject = `Nouveau message : ${d.name}${d.project ? ` · ${d.project}` : ""}`;

  const body = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 28px;">
      ${row("E-mail", `<a href="mailto:${esc(d.email)}" style="color:${C.magenta};text-decoration:none;">${esc(d.email)}</a>`)}
      ${row("Téléphone / WhatsApp", d.phone ? `<a href="tel:${esc(phoneDigits)}" style="color:${C.text};text-decoration:none;">${esc(d.phone)}</a>` : dash)}
      ${row("Projet / établissement", d.project ? esc(d.project) : dash)}
      ${row("Budget prévu", esc(d.budget))}
      ${row("Priorité marketing", d.priorities.length ? esc(d.priorities.join(", ")) : dash)}
      ${row("Services recherchés", d.services.length ? esc(d.services.join(", ")) : dash)}
      ${row("Nous a connus par", d.source ? esc(d.source) : dash)}
    </table>

    <p style="margin:0 0 10px;font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${C.muted};">Message</p>
    <div style="margin:0 0 28px;font-family:${FONT};font-size:15px;line-height:1.6;color:${C.text};">
      ${d.message ? nl2br(d.message) : `<span style="color:${C.muted};">(pas de message)</span>`}
    </div>

    <div style="margin:0 0 16px;">${button(replyHref, `Répondre à ${first}`, true)}${button(adminHref, "Voir dans l'admin", false)}</div>

    <p style="margin:0;font-family:${FONT};font-size:12px;line-height:1.6;color:${C.muted};">
      Reçu le ${esc(date)} (heure de Madagascar) depuis le formulaire de la page Contact.<br>
      « Répondre » dans votre messagerie écrit directement à ${esc(d.email)}.
    </p>`;

  const html = layout({
    preheader: `${d.name}${d.project ? ` · ${d.project}` : ""} : ${d.message.slice(0, 120)}`,
    eyebrow: "Nouveau message",
    title: `${esc(d.name)}<span style="color:${C.muted};font-weight:500;"> vous a écrit</span>`,
    body,
  });

  const text = [
    `Nouveau message de ${d.name}`,
    "",
    `E-mail : ${d.email}`,
    `Téléphone / WhatsApp : ${d.phone || dash}`,
    `Projet / établissement : ${d.project || dash}`,
    `Budget prévu : ${d.budget}`,
    `Priorité marketing : ${d.priorities.join(", ") || dash}`,
    `Services recherchés : ${d.services.join(", ") || dash}`,
    `Nous a connus par : ${d.source || dash}`,
    "",
    "Message :",
    d.message || "(pas de message)",
    "",
    `Voir dans l'admin : ${adminHref}`,
    `Reçu le ${date} (heure de Madagascar).`,
  ].join("\n");

  return { subject, html, text };
}
