"use client";

import CaseStackScroll, { type CaseCard } from "@/components/ui/case-stack-scroll";

/**
 * Études de cas en « paquet de cartes » au défilement (une carte par écran, scène épinglée sous le menu).
 * Accueil : les réalisations publiées (admin → Réalisations), chargées par app/page.tsx ;
 * sans réalisation, les 3 cartes de la maquette (components/ui/case-stack-scroll.tsx, CARDS).
 */
export default function CaseStack({ cards }: { cards?: CaseCard[] }) {
  return (
    <div className="case-stack" id="etudes-de-cas">
      {/* top : hauteur du menu fixe */}
      <CaseStackScroll top={72} cards={cards} />
    </div>
  );
}
