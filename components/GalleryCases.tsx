"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { CaseCard } from "@/lib/cases";

/**
 * Galerie horizontale des études de cas (« Scroll Horizontal Gallery », reprise fidèlement).
 * Une zone de 300vh ; dedans, une bande épinglée (sticky) de la largeur d'une carte, centrée.
 * En descendant, la rangée glisse de la première carte centrée à la dernière carte centrée (useScroll / useTransform).
 * Cartes 400 × 500 (280 × 350 sur mobile), bas teinté à la couleur de la charte (multiply), nom du client.
 * Accueil : sous « Ce que ça change, concrètement. », sans titre ni bouton (intro / outro à false), en mode « full » :
 *   1er temps du défilement : les cartes (400 × 500) grandissent (72 % de la largeur, 80 % de la hauteur) ;
 *   2e temps : elles défilent, de la première à la dernière.
 * Page Essai : avec titre et bouton, cartes 400 × 500.
 * Au survol d'une carte (souris), la bulle rose « Voir le projet » suit le pointeur et remplace le curseur (comme l'ancien paquet de cartes).
 */
const HUES = ["var(--jaune-dore)", "var(--bleu-ca)", "var(--rose-magenta)"];

type Item = Pick<CaseCard, "href" | "client" | "image"> & { imageSm?: string };

export default function GalleryCases({ cases, intro = true, outro = true, full = false }: { cases: Item[]; intro?: boolean; outro?: boolean; full?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const n = cases.length;
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  // distance : de la première carte centrée à la dernière (largeur d'une carte + écart, lus à l'écran : 400 + 30, ou 280 + 15 sur mobile)
  const [step, setStep] = useState(430);
  useEffect(() => {
    const measure = () => {
      const g = galleryRef.current;
      const first = g?.children[0] as HTMLElement | undefined;
      if (g && first) setStep(first.offsetWidth + parseFloat(getComputedStyle(g).columnGap || "0"));
    };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);
  const transform = useTransform(scrollYProgress, (v) => `translateX(${-v * (n - 1) * step}px)`);

  // mode plein écran : taille, écart, arrondi et position calculés à chaque défilement (variables CSS sur .gc)
  const rootRef = useRef<HTMLDivElement>(null);
  const paint = (v: number) => {
    const root = rootRef.current;
    const stage = root?.querySelector<HTMLElement>(".gc-sticky");
    if (!full || !root || !stage) return;
    const GROW = 0.3; // part du défilement consacrée à l'agrandissement
    // courbes douces (accélère puis ralentit) pour l'agrandissement et pour le glissement
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const t = ease(Math.min(1, Math.max(0, v / GROW)));
    const s = ease(Math.min(1, Math.max(0, (v - GROW) / (1 - GROW))));
    const vw = stage.clientWidth;
    const vh = stage.clientHeight;
    const mobile = innerWidth <= 600;
    const small = mobile ? { w: 280, h: 350, g: 15, r: 12 } : { w: 400, h: 500, g: 30, r: 12 };
    // taille finale : 72 % de la largeur de l'écran (1040 px au plus), 80 % de la hauteur ; sur mobile, 16 px de marge
    const big = mobile
      ? { w: vw - 32, h: vh * 0.86, g: 12, r: 10 }
      : { w: Math.min(vw * 0.72, 1040), h: vh * 0.8, g: 28, r: 12 };
    const w = small.w + (big.w - small.w) * t;
    const h = small.h + (big.h - small.h) * t;
    const gap = small.g + (big.g - small.g) * t;
    const x = (vw - w) / 2 - s * (n - 1) * (w + gap);
    root.style.setProperty("--w", `${w.toFixed(1)}px`);
    root.style.setProperty("--h", `${h.toFixed(1)}px`);
    root.style.setProperty("--gap", `${gap.toFixed(1)}px`);
    root.style.setProperty("--r", `${(small.r + (big.r - small.r) * t).toFixed(1)}px`);
    root.style.setProperty("--x", `${x.toFixed(1)}px`);
    root.style.setProperty("--t", t.toFixed(3));
  };
  // bulle « Voir le projet » : suit la souris (avec un léger retard) au survol d'une carte
  const [hover, setHover] = useState(false);
  const curX = useSpring(0, { stiffness: 500, damping: 40, mass: 0.5 });
  const curY = useSpring(0, { stiffness: 500, damping: 40, mass: 0.5 });
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    curX.set(e.clientX - r.left);
    curY.set(e.clientY - r.top);
  };

  // suivi amorti : la galerie rattrape le défilement en douceur au lieu de le suivre au pixel près
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6, restDelta: 0.0005 });
  useMotionValueEvent(smooth, "change", paint);
  useEffect(() => {
    if (!full) return;
    const onResize = () => paint(smooth.get());
    onResize();
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [full]);

  if (!n) return null;

  return (
    <div ref={rootRef} className={"gc" + (full ? " gc--full" : "")} style={{ "--n": cases.length } as React.CSSProperties}>
      {intro && (
        <section className="gc-intro">
          <p className="gc-tag">
            <i aria-hidden="true" />
            Nos réalisations
          </p>
          <h2>
            Des projets, <em>des résultats.</em>
          </h2>
        </section>
      )}

      <div ref={containerRef} className="gc-scroll">
        <div className={"gc-sticky" + (hover ? " is-hover" : "")} onPointerMove={onMove}>
          <motion.div ref={galleryRef} className="gc-row" style={full ? undefined : { transform }}>
            {cases.map((c, i) => (
              <a
                key={i}
                href={c.href}
                className="gc-item"
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
                style={
                  {
                    "--hue": HUES[i % HUES.length],
                    "--img": c.image ? `url("${c.image}")` : "none",
                    "--img-sm": `url("${c.imageSm || c.image}")`,
                  } as React.CSSProperties
                }
              >
                <span className="gc-content">
                  <span className="gc-name">{c.client}</span>
                </span>
              </a>
            ))}
          </motion.div>
          <motion.div className="gc-cursor" style={{ x: curX, y: curY }} aria-hidden="true">
            <span>
              Voir le projet
              <svg viewBox="0 0 12 12" width="12" height="12">
                <path d="M2 1l9 5-4 1-2 4z" fill="currentColor" />
              </svg>
            </span>
          </motion.div>
        </div>
      </div>

      {outro && (
        <section className="gc-outro">
          <a href="/realisations" className="gc-all">
            Voir toutes les réalisations
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </section>
      )}
    </div>
  );
}
