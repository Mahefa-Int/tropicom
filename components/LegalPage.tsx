import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import RevealObserver from "./RevealObserver";

/**
 * Gabarit des pages légales (Mentions légales, Politique de confidentialité) : en-tête compact
 * (sur-titre, titre, date) puis le texte en une colonne lisible. Conteneur 1440 centré ; texte 16 px minimum.
 * Les sections sont des <section> avec un <h2> ; listes et blocs « clé : valeur » via les classes ci-dessous.
 */
export default function LegalPage({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="lg">
        <header className="lg-head">
          <p className="lg-kicker">Informations légales</p>
          <h1 className="lg-title">{title}</h1>
          {updated && <p className="lg-date">Dernière mise à jour : {updated}</p>}
        </header>
        <div className="lg-body">{children}</div>
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}

/** lignes « Libellé : valeur » (coordonnées, identification) */
export function LegalFacts({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="lg-facts">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}&nbsp;:</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
