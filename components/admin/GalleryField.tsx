"use client";

import { useRef, useState } from "react";
import { Icons } from "./icons";
import { uploadImage } from "./upload";
import MediaPicker from "./MediaPicker";

type Shot = { src: string; alt: string; w?: number; h?: number; _k: number };

/**
 * Galerie de visuels d'une réalisation : on dépose (ou choisit) plusieurs images d'un coup,
 * elles s'affichent en vignettes dans l'ordre de la page ; flèches pour changer l'ordre, ✕ pour retirer.
 * Sur la page publique, elles sont rangées en lignes justifiées (2 ou 3 par ligne, même hauteur).
 */
export default function GalleryField({
  items,
  onChange,
  newKey,
  max = 12,
}: {
  items: Shot[];
  onChange: (next: Shot[]) => void;
  newKey: () => number;
  max?: number;
}) {
  const [busy, setBusy] = useState(0);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");
  const [picking, setPicking] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  // dernière liste connue (les envois s'enchaînent : chaque image s'ajoute à la liste à jour)
  const latest = useRef(items);
  latest.current = items;
  const push = (s: Omit<Shot, "_k">) => {
    const next = [...latest.current, { ...s, _k: newKey() }];
    latest.current = next;
    onChange(next);
  };

  const send = async (list?: FileList | null) => {
    const files = Array.from(list ?? []).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    const room = max - latest.current.length;
    setError(room < files.length ? `${max} visuels au plus : ${Math.max(0, room)} ajouté(s).` : "");
    for (const f of files.slice(0, Math.max(0, room))) {
      setBusy((n) => n + 1);
      const r = await uploadImage(f);
      setBusy((n) => n - 1);
      if ("url" in r) push({ src: r.url, alt: "", w: r.width, h: r.height });
      else setError(r.error);
    }
    if (input.current) input.current.value = "";
  };

  const move = (i: number, dir: -1 | 1) => {
    const n = [...items];
    [n[i], n[i + dir]] = [n[i + dir], n[i]];
    onChange(n);
  };
  const full = items.length >= max;

  return (
    <div className="adm-field">
      {items.length > 0 && (
        <ul className="adm-gal">
          {items.map((g, i) => (
            <li key={g._k}>
              <div className="adm-gal-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt="" />
                <span className="adm-gal-n">{i + 1}</span>
              </div>
              <div className="adm-gal-tools">
                <button type="button" className="adm-btn adm-btn--ghost adm-btn--sm" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Avancer">←</button>
                <button type="button" className="adm-btn adm-btn--ghost adm-btn--sm" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Reculer">→</button>
                <button type="button" className="adm-btn adm-btn--ghost adm-btn--sm" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label="Retirer">✕</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {!full && (
        <div
          className={"adm-image adm-gal-drop" + (drag ? " is-drag" : "")}
          role="button"
          tabIndex={0}
          onClick={() => input.current?.click()}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && input.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            send(e.dataTransfer.files);
          }}
        >
          <span>
            {Icons.upload}
            <br />
            {busy ? `Envoi… (${busy} restante${busy > 1 ? "s" : ""})` : "Cliquer ou déposer des images (plusieurs à la fois)"}
          </span>
          <input ref={input} type="file" accept="image/*" multiple onChange={(e) => send(e.target.files)} />
        </div>
      )}

      <div className="adm-image-tools">
        {!full && (
          <button type="button" className="adm-btn adm-btn--sm" onClick={() => setPicking(true)}>
            Choisir dans la Médiathèque
          </button>
        )}
      </div>
      {picking && (
        <MediaPicker
          onClose={() => setPicking(false)}
          onPick={(m) => {
            setError("");
            push({ src: m.url, alt: "", w: m.width ?? undefined, h: m.height ?? undefined });
          }}
        />
      )}
      {error && <small style={{ color: "#ff9b9e" }}>{error}</small>}
      <small>{items.length} / {max} visuels. L’ordre des vignettes est celui de la page.</small>
    </div>
  );
}
