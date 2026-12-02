/** Données des cartes de « Ce que ça change, concrètement. » (paquet de cartes de l'accueil), partagées serveur / client. */

/** Halo de couleur posé sur la carte (en px de la maquette, repère de la carte 1312 × 666). */
export type CaseGlow = { x: number; y: number; w: number; h: number; rot: number; blur: number; color: string }

export type CaseCard = {
  title: string
  category: string
  /** Photo affichée en haut de la carte (bande 1280 × 400). */
  image: string
  /** Halos de couleur de la carte (bleu canard, doré, magenta…). */
  glows?: CaseGlow[]
  href?: string
}

/** Les 3 études de cas de la maquette (sans réalisation publiée) ; leurs halos servent aussi aux autres cartes, à tour de rôle. */
export const CARDS: CaseCard[] = [
  {
    title: "GRAND HOTEL DIEGO",
    category: "Nos réalisations",
    image: "/images/cas/grand-hotel-diego.webp",
    glows: [
      { x: 130, y: 598, w: 840, h: 103, rot: -21.4, blur: 92, color: "rgba(53, 132, 125, 0.73)" },
    ],
  },
  {
    title: "ECHOES OF THE FOREST",
    category: "Nos réalisations",
    image: "/images/cas/echoes-of-the-forest.webp",
    glows: [
      { x: 1063, y: 271, w: 425, h: 306, rot: -29.7, blur: 139, color: "rgba(223, 176, 28, 0.97)" },
      { x: 369, y: 599, w: 259, h: 114, rot: -22.3, blur: 44, color: "rgba(0, 0, 0, 0.66)" },
    ],
  },
  {
    title: "CALUMMA TRAVEL MADAGASCAR",
    category: "Nos réalisations",
    image: "/images/cas/calumma-travel-madagascar.webp",
    glows: [
      { x: 14, y: 660, w: 723, h: 119, rot: -26.3, blur: 68, color: "rgba(169, 0, 97, 0.72)" },
      { x: 608, y: 415, w: 1153, h: 232, rot: -45.5, blur: 146, color: "rgba(0, 0, 0, 0.71)" },
    ],
  },
]
