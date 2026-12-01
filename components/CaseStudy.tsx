"use client";

import { useEffect, useState } from "react";
import CtaIcon from "./CtaIcon";
import type { CaseData } from "@/lib/cases";

/**
 * Étude de cas (page « single » d'une réalisation, /realisations/[slug]). Maquette 1440 × 6291, barre de menu comprise.
 * Contenu géré dans l'admin (Réalisations) ; voir lib/cases.ts. Une section vide est masquée, avec son entrée du sommaire.
 */
const SECTIONS = [
  { id: "contexte", label: "Le contexte" },
  { id: "enjeu", label: "Le défi" },
  { id: "reponse", label: "Notre approche" },
  { id: "resultat", label: "Le résultat" },
];

const splitLines = (text: string) =>
  text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

/** texte saisi dans l'admin : chaque retour à la ligne devient un <br> (masqué sur mobile) */
function br(text: string) {
  const lines = splitLines(text);
  return lines.map((l, i) => (
    <span key={i}>
      {l}
      {i < lines.length - 1 && (
        <>
          {" "}
          <br />
        </>
      )}
    </span>
  ));
}
const has = (t: string) => t.trim().length > 0;

/** **mot** → gras */
function inline(text: string) {
  return text
    .split(/(\*\*[^*]+\*\*)/)
    .map((part, i) => (part.length > 4 && part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part));
}
/** texte long : une ligne vide = un nouveau paragraphe ; un simple retour à la ligne = un retour à la ligne */
function paras(text: string) {
  return text
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p, i) => {
      const lines = p.split(/\r?\n/);
      return (
        <p key={i}>
          {lines.map((l, j) => (
            <span key={j}>
              {inline(l)}
              {j < lines.length - 1 && <br />}
            </span>
          ))}
        </p>
      );
    });
}
const nn = (i: number) => String(i + 1).padStart(2, "0");

/** axes de « Notre approche » : lignes numérotées ; au survol un fond jaune glisse, au clic la description se déplie */
function Axes({ items }: { items: { title: string; text: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="cs-axes">
      {items.map((a, i) => {
        const can = has(a.text);
        const on = open === i;
        return (
          <li key={i} className={on ? "is-open" : undefined} style={{ "--i": i } as React.CSSProperties}>
            <h3>
              <button type="button" className={can ? undefined : "is-static"} aria-expanded={can ? on : undefined} disabled={!can} onClick={() => setOpen(on ? null : i)}>
                <span className="cs-axl-n">{nn(i)}</span>
                <span className="cs-axl-t">{a.title}</span>
                {can && <span className="cs-axl-plus" aria-hidden="true" />}
              </button>
            </h3>
            {can && (
              <div className="cs-axl-body">
                <div>
                  <div className="cs-text">{paras(a.text)}</div>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function CaseStudy({ data }: { data: CaseData }) {
  const d = data.details;
  const show: Record<string, boolean> = {
    contexte: has(d.context),
    enjeu: has(d.stake) || has(d.stakeText),
    reponse: has(d.answerLead) || has(d.answerHighlight) || has(d.answerText) || d.levers.some((l) => has(l.title)),
    resultat: has(d.resultsText),
  };
  const sections = SECTIONS.filter((s) => show[s.id]);
  const ids = sections.map((s) => s.id).join();
  const [active, setActive] = useState(sections[0]?.id ?? "");

  // sommaire : la dernière section passée au-dessus du tiers de l'écran est mise en avant
  useEffect(() => {
    const els = ids
      .split(",")
      .map((id) => document.getElementById("cs-" + id))
      .filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let cur = els[0]?.id.slice(3) ?? "";
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id.slice(3);
      // tout en bas de la page : la dernière section, même si elle n'atteint pas la ligne
      if (els.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = els[els.length - 1].id.slice(3);
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById("cs-" + id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", "#" + id);
  };

  const levers = d.levers.filter((l) => has(l.title) || has(l.text));
  const gallery = d.gallery.filter((g) => g.src);
  const ratio = (g: { w?: number; h?: number }) => (g.w && g.h ? g.w / g.h : 0);
  // lignes justifiées : 2 ou 3 visuels par ligne, à la même hauteur, qui remplissent la largeur (images entières).
  // Une ligne se ferme quand la somme des formes (largeur / hauteur) atteint ROW_FILL, ou à 3 visuels ;
  // un visuel resté seul à la fin rejoint la ligne d'avant s'il y a de la place, sinon il est affiché en grand.
  const ROW_FILL = 2.4;
  const rows: { g: (typeof gallery)[number]; ar: number }[][] = [];
  let cur: (typeof rows)[number] = [];
  for (const g of gallery) {
    cur.push({ g, ar: ratio(g) || 1.25 });
    if (cur.length === 3 || cur.reduce((n, x) => n + x.ar, 0) >= ROW_FILL) { rows.push(cur); cur = []; }
  }
  if (cur.length) {
    const prev = rows[rows.length - 1];
    if (cur.length === 1 && prev && prev.length < 3) prev.push(cur[0]);
    else {
      // ligne d'avant pleine (3) : elle prête son dernier visuel pour finir sur deux lignes de 2
      if (cur.length === 1 && prev && prev.length === 3) cur.unshift(prev.pop()!);
      rows.push(cur);
    }
  }

  return (
    <article className="cs">
      {/* ---------- en-tête ---------- */}
      <header className="cs-head" data-reveal>
        <nav className="cs-crumb" aria-label="Fil d’Ariane">
          <a href="/realisations">
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M10 6H2.5M5.5 3 2.5 6l3 3" />
            </svg>
            Réalisations
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{data.name}</span>
        </nav>
        <h1 className="cs-title">
          {/* le début en jaune et la suite s'enchaînent sur la même ligne (pas de retour à la ligne forcé après le jaune) */}
          {(() => {
            const [first = "", ...more] = splitLines(d.titleRest);
            return (
              <>
                <span className="cs-l">
                  <span>
                    <span className="cs-gold">{d.titleLead}</span>
                    {first && " " + first}
                  </span>
                </span>
                {more.map((l, i) => (
                  <span className="cs-l" key={i}>
                    <span>{l}</span>
                  </span>
                ))}
              </>
            );
          })()}
        </h1>
        {has(d.description) && <p className="cs-desc">{d.description}</p>}
      </header>

      {/* ---------- photo ---------- */}
      {data.heroSrc && (
        <figure className="cs-hero" data-reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={data.heroSrc} alt={d.hero.alt || data.name} fetchPriority="high" />
        </figure>
      )}

      {/* ---------- sommaire · contexte · enjeu · réponse ---------- */}
      {sections.length > 0 && (
        <div className="cs-body">
          <nav className="cs-toc" aria-label="Sommaire de l’étude">
            <ol>
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={"#" + s.id} className={active === s.id ? "is-on" : undefined} onClick={(e) => go(e, s.id)}>
                    {nn(i)} {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="cs-main">
            {show.contexte && (
              <section id="cs-contexte" className="cs-sec cs-ctx" data-reveal aria-labelledby="cs-ctx-l">
                <p className="cs-label" id="cs-ctx-l">Le contexte</p>
                <div className="cs-text cs-ctx-t">{paras(d.context)}</div>
              </section>
            )}

            {show.enjeu && (
              <section id="cs-enjeu" className="cs-sec cs-stake" data-reveal aria-labelledby="cs-stake-l">
                <p className="cs-label" id="cs-stake-l">Le défi</p>
                {has(d.stake) && <h2 className="cs-stake-t">{br(d.stake)}</h2>}
                {has(d.stakeText) && <div className="cs-text">{paras(d.stakeText)}</div>}
              </section>
            )}

            {show.reponse && (
              <section id="cs-reponse" className="cs-sec cs-answer" data-reveal aria-labelledby="cs-answer-l">
                <p className="cs-label" id="cs-answer-l">Notre approche</p>
                {has(d.answerText) && <div className="cs-text">{paras(d.answerText)}</div>}
                {(has(d.answerLead) || has(d.answerHighlight)) && (
                  <p className="cs-answer-t">
                    {d.answerLead} <em>{br(d.answerHighlight)}</em>
                  </p>
                )}
                {levers.length > 0 && <Axes items={levers} />}
              </section>
            )}

            {show.resultat && (
              <section id="cs-resultat" className="cs-sec cs-result" data-reveal aria-labelledby="cs-result-l">
                <p className="cs-label" id="cs-result-l">Le résultat</p>
                <div className="cs-text">{paras(d.resultsText)}</div>
              </section>
            )}
          </div>
        </div>
      )}

      {/* ---------- visuels ---------- */}
      {gallery.length > 0 && (
        <div className="cs-gallery">
          {rows.map((row, r) => (
            <div key={r} className={"cs-row" + (row.length === 1 ? " is-solo" : "")}>
              {row.map(({ g, ar }, i) => (
                <figure key={i} className="cs-shot" data-reveal style={{ "--ar": ar } as React.CSSProperties}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.src} alt={g.alt || data.name} width={g.w} height={g.h} loading="lazy" />
                </figure>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* ---------- appel à l'action (identique sur toutes les réalisations) · projet suivant ---------- */}
      <div className={"cs-end" + (data.next ? "" : " is-solo")}>
        <section className="cs-cta" data-reveal aria-labelledby="cs-cta-t">
          <h2 id="cs-cta-t">Un enjeu comparable ?</h2>
          <p>Le diagnostic est offert.</p>
          <a href="/#contact" className="cta cs-cta-btn">
            <CtaIcon />
            <span className="cta-label">Demander un diagnostic</span>
          </a>
        </section>
        {data.next && (
          <a className="cs-next" href={data.next.href} data-reveal>
            <span className="cs-next-media">
              {data.next.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="cs-next-img" src={data.next.image} alt="" loading="lazy" />
              )}
              <span className="cs-next-pill">Projet suivant</span>
              <span className="cs-next-arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M5 11 11 5M6 5h5v5" />
                </svg>
              </span>
              {has(data.next.stat) && (
                <span className="cs-next-stat">
                  <b>{data.next.stat}</b>
                  <span>{data.next.statText}</span>
                </span>
              )}
            </span>
            <span className="cs-next-body">
              <span className="cs-next-client">{data.next.client}</span>
              <span className="cs-next-title">{data.next.title}</span>
              <span className="cs-next-tags">{data.next.tags}</span>
            </span>
          </a>
        )}
      </div>
    </article>
  );
}
