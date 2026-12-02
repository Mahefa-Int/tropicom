"use client";

import { useOptimistic, useTransition } from "react";
import { setCaseHome } from "@/lib/admin/actions";

/** case « Accueil » de la liste des réalisations : coche / décoche directement, sans ouvrir la fiche */
export default function HomeToggle({ id, on, name }: { id: number; on: boolean; name: string }) {
  const [pending, start] = useTransition();
  const [checked, setChecked] = useOptimistic(on);
  return (
    <label className="adm-check" aria-label={`Afficher « ${name} » sur l'accueil`}>
      <input
        type="checkbox"
        checked={checked}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.checked;
          start(async () => {
            setChecked(next);
            const r = await setCaseHome(id, next);
            if (r.error) window.alert(r.error);
          });
        }}
      />
      <span aria-hidden="true" />
    </label>
  );
}
