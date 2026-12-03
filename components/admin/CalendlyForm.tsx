"use client";

import { useActionState } from "react";
import { saveCalendlyUrl } from "@/lib/admin/actions";

/** lien Calendly des boutons de prise de rendez-vous du site */
export default function CalendlyForm({ url }: { url: string }) {
  const [state, action, pending] = useActionState(saveCalendlyUrl, undefined);
  return (
    <form action={action} className="adm-card adm-stack" style={{ marginBottom: 16 }}>
      <h2>Lien de prise de rendez-vous</h2>
      <p className="adm-card-text">
        Les boutons « Demander un diagnostic », « Réserver un créneau » et « Prendre rendez-vous » du site ouvrent ce lien. Laissé vide, ces boutons ne font rien.
      </p>
      {state?.error && <p className="adm-alert adm-alert--error">{state.error}</p>}
      {state?.ok && <p className="adm-alert adm-alert--ok">{state.ok}</p>}
      <div className="adm-field">
        <label htmlFor="cal-url">Lien Calendly</label>
        <input id="cal-url" name="url" type="url" className="adm-input" placeholder="https://calendly.com/…" defaultValue={state?.fields?.url ?? url} />
      </div>
      <div>
        <button type="submit" className="adm-btn adm-btn--primary" disabled={pending}>
          {pending ? "Enregistrement…" : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}
