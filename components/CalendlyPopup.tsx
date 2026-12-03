"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Prise de rendez-vous en fenêtre : tout lien vers /rendez-vous (« Demander un diagnostic », « Réserver un créneau »,
 * « Prendre rendez-vous ») ouvre le Calendly réglé dans admin → Rendez-vous, affiché dans une fenêtre par-dessus la page.
 * Sans lien Calendly (ou si la lecture échoue), le bouton ne fait rien.
 * Monté une fois dans app/layout.tsx.
 */
let cached: Promise<string> | null = null;
const loadUrl = () =>
  (cached ??= fetch("/api/booking-link", { cache: "no-store" })
    .then((r) => r.json())
    .then((d: { url?: string }) => d.url || "")
    .catch(() => {
      cached = null;
      return "";
    }));

function embedUrl(url: string) {
  const u = new URL(url);
  u.searchParams.set("embed_domain", location.host);
  u.searchParams.set("embed_type", "Inline");
  u.searchParams.set("hide_gdpr_banner", "1");
  return u.toString();
}

export default function CalendlyPopup() {
  const ref = useRef<HTMLDialogElement>(null);
  const [src, setSrc] = useState("");

  useEffect(() => {
    const link = (e: Event) => (e.target as Element | null)?.closest?.('a[href="/rendez-vous"]') as HTMLAnchorElement | null;
    // le lien est lu dès le survol : la fenêtre s'ouvre sans attente au clic
    const hover = (e: Event) => {
      if (link(e)) loadUrl();
    };
    const click = (e: MouseEvent) => {
      const a = link(e);
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      loadUrl().then((url) => {
        if (!url) return; // pas de lien Calendly dans l'admin : le bouton ne fait rien
        setSrc(embedUrl(url));
        ref.current?.showModal();
      });
    };
    document.addEventListener("pointerover", hover, { passive: true });
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("pointerover", hover);
      document.removeEventListener("click", click);
    };
  }, []);

  return (
    <dialog ref={ref} className="cal-dialog" aria-label="Prendre rendez-vous" onClose={() => setSrc("")}>
      <button type="button" className="bk-dialog-x" onClick={() => ref.current?.close()} aria-label="Fermer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      {src && <iframe src={src} title="Prendre rendez-vous" />}
    </dialog>
  );
}
