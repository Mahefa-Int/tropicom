"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Essai (page /essai) : quatre présentations animées des axes de « Notre approche » (page d'une réalisation).
 * Contenu d'exemple ; la version retenue remplacera les cartes qui se retournent de components/CaseStudy.tsx.
 */
const AXES = [
  {
    title: "Branding & identité de marque",
    text: "Refonte du logo, sélection des typographies et des couleurs, création d’une nouvelle charte graphique. Chaque élément traduit l’univers de l’établissement.",
  },
  {
    title: "Contenu et studio",
    text: "Shootings photo et vidéo des chambres, du restaurant et des équipes, pensés pour chaque réseau : reels, carrousels, stories.",
  },
  {
    title: "Gestion des réseaux sociaux",
    text: "Calendrier éditorial, publication, modération et suivi des performances chaque mois, pour une présence régulière et cohérente.",
  },
  {
    title: "Distribution digitale & OTA",
    text: "Des offres accessibles sur les principales plateformes de réservation, avec des fiches soignées et des tarifs cohérents.",
  },
];
const nn = (i: number) => String(i + 1).padStart(2, "0");

/* 1 · lignes qui se remplissent de jaune au survol, description dépliée au clic */
function Lines({ variant = "" }: { variant?: "" | "up" | "line" | "ticker" | "num" }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className={"axl" + (variant ? " axl--" + variant : "")} data-reveal>
      {AXES.map((a, i) => (
        <li key={i} style={{ "--i": i } as React.CSSProperties} className={open === i ? "is-open" : undefined}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span className="axl-n">{nn(i)}</span>
            <span className="axl-t">{a.title}</span>
            <span className="axl-plus" aria-hidden="true" />
            {variant === "ticker" && (
              <span className="axl-ticker" aria-hidden="true">
                <span>
                  {Array.from({ length: 6 }, (_, k) => (
                    <span key={k}>{a.title} ·&nbsp;</span>
                  ))}
                </span>
              </span>
            )}
          </button>
          <div className="axl-body">
            <div>
              <p>{a.text}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* 2 · onglets : titres à gauche, indicateur jaune qui glisse, description en fondu à droite */
function Tabs() {
  const [cur, setCur] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState({ y: 0, h: 0 });
  useLayoutEffect(() => {
    const b = listRef.current?.children[cur] as HTMLElement | undefined;
    if (b) setBar({ y: b.offsetTop, h: b.offsetHeight });
  }, [cur]);
  return (
    <div className="axt" data-reveal>
      <div className="axt-list" ref={listRef} role="tablist">
        {AXES.map((a, i) => (
          <button key={i} type="button" role="tab" aria-selected={cur === i} className={cur === i ? "is-on" : undefined} onClick={() => setCur(i)}>
            <span>{nn(i)}</span>
            {a.title}
          </button>
        ))}
        <i className="axt-bar" style={{ translate: `0 ${bar.y}px`, height: bar.h }} aria-hidden="true" />
      </div>
      <div className="axt-panel" role="tabpanel" key={cur}>
        <span className="axt-n">{nn(cur)}</span>
        <h3>{AXES[cur].title}</h3>
        <p>{AXES[cur].text}</p>
      </div>
    </div>
  );
}

/* 3 · accordéon horizontal : la bande survolée ou cliquée s'élargit */
function Bands() {
  const [cur, setCur] = useState(0);
  return (
    <div className="axh" data-reveal>
      {AXES.map((a, i) => (
        <button
          key={i}
          type="button"
          className={"axh-band" + (cur === i ? " is-on" : "")}
          style={{ "--i": i } as React.CSSProperties}
          aria-expanded={cur === i}
          onMouseEnter={() => setCur(i)}
          onFocus={() => setCur(i)}
          onClick={() => setCur(i)}
        >
          <span className="axh-n">{nn(i)}</span>
          <span className="axh-side" aria-hidden="true">
            {a.title}
          </span>
          <span className="axh-content">
            <span className="axh-t">{a.title}</span>
            <span className="axh-d">{a.text}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

/* 4 · pile de cartes : la carte du dessus s'envole et repasse sous la pile */
function Stack() {
  const n = AXES.length;
  const [cur, setCur] = useState(0);
  const [out, setOut] = useState<{ i: number; dir: number } | null>(null);
  const go = (dir: number) => {
    setOut({ i: cur, dir });
    setCur((c) => (c + dir + n) % n);
  };
  useEffect(() => {
    if (!out) return;
    const t = setTimeout(() => setOut(null), 800);
    return () => clearTimeout(t);
  }, [out]);
  return (
    <div className="axs" data-reveal>
      <div className="axs-pile">
        {AXES.map((a, i) => {
          const pos = (i - cur + n) % n;
          return (
            <article
              key={i}
              className={"axs-card" + (out?.i === i ? (out.dir > 0 ? " is-out" : " is-out is-back") : "")}
              style={{ "--pos": pos, zIndex: n - pos } as React.CSSProperties}
              aria-hidden={pos !== 0}
              onClick={() => pos === 0 && go(1)}
            >
              <span className="axs-n">
                {nn(i)} / {nn(n - 1)}
              </span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </article>
          );
        })}
      </div>
      <div className="axs-nav">
        <button type="button" onClick={() => go(-1)} aria-label="Axe précédent">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>
        <span>
          {cur + 1} / {n}
        </span>
        <button type="button" onClick={() => go(1)} aria-label="Axe suivant">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function AxesDemos() {
  return (
    <main className="essai axd">
      <h1>Essai : présentations des axes de « Notre approche »</h1>
      <section>
        <h2>
          1a · Lignes qui se remplissent <small>survol = fond jaune de gauche à droite, clic = description</small>
        </h2>
        <Lines />
      </section>
      <section>
        <h2>
          1b · Remplissage par le bas <small>le jaune monte, le numéro grossit, flèche au lieu du +</small>
        </h2>
        <Lines variant="up" />
      </section>
      <section>
        <h2>
          1c · Soulignement <small>pas de fond : un trait jaune file sous la ligne, le titre glisse et passe en jaune</small>
        </h2>
        <Lines variant="line" />
      </section>
      <section>
        <h2>
          1d · Bandeau défilant <small>au survol, le titre défile en boucle sur fond jaune</small>
        </h2>
        <Lines variant="ticker" />
      </section>
      <section>
        <h2>
          1e · Grands numéros <small>numéro géant en contour qui se remplit, fond qui part du centre</small>
        </h2>
        <Lines variant="num" />
      </section>
      <section>
        <h2>
          2 · Onglets avec panneau <small>clic sur un titre</small>
        </h2>
        <Tabs />
      </section>
      <section>
        <h2>
          3 · Accordéon horizontal <small>survol ou clic sur une bande</small>
        </h2>
        <Bands />
      </section>
      <section>
        <h2>
          4 · Pile de cartes <small>clic sur la carte ou flèches</small>
        </h2>
        <Stack />
      </section>
    </main>
  );
}
