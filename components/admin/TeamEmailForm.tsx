"use client";

import { useActionState } from "react";
import { saveTeamEmail } from "@/lib/admin/actions";

/** adresse qui reçoit un e-mail à chaque message envoyé depuis le site */
export default function TeamEmailForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(saveTeamEmail, undefined);
  return (
    <form action={action} className="adm-card adm-stack" style={{ marginBottom: 16 }}>
      <h2>Adresse de réception</h2>
      <p className="adm-card-text">Chaque message envoyé depuis la page Contact arrive ici et par e-mail à cette adresse. Plusieurs adresses : séparez-les par des virgules.</p>
      {state?.error && <p className="adm-alert adm-alert--error">{state.error}</p>}
      {state?.ok && <p className="adm-alert adm-alert--ok">{state.ok}</p>}
      <div className="adm-field">
        <label htmlFor="team-email">E-mail du destinataire</label>
        <input id="team-email" name="email" type="text" inputMode="email" className="adm-input" placeholder="contact@exemple.com" defaultValue={state?.fields?.email ?? email} required />
      </div>
      <div>
        <button type="submit" className="adm-btn adm-btn--primary" disabled={pending}>
          {pending ? "Enregistrement…" : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}
