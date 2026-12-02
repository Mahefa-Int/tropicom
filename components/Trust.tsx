/**
 * « Ils nous ont fait confiance » : ruban + bande de logos qui défile en continu (pause au survol).
 * Logos : /images/confiance/logos/*.webp — détourés (fond transparent) depuis « Logo clients », 160 px de haut ;
 * les logos blancs posés sur un fond de couleur ont pris la couleur de ce fond (lisibles sur le bandeau blanc).
 */
const PARTNERS: [string, string][] = [
  // mis en avant (en tête du bandeau)
  ["Antsanitia Resort", "antsanitia-resort"],
  ["Le Grand Hôtel", "le-grand-hotel"],
  ["Ministère du Tourisme et de l'Artisanat", "ministere-tourisme-artisanat"],
  ["Jardin Maore", "jardin-maore"],
  ["San Cristobal", "sc"],
  ["Café du Musée", "cafe-du-musee"],
  ["Calumma Travel DMC", "calumma-travel"],
  // les autres
  ["Globatlas", "globatlas"],
  ["Aventour Madagascar", "aventour-madagascar"],
  ["L'Odyssée", "l-odyssee"],
  ["Maison Lovasoa", "maison-lovasoa"],
  ["Tana Boutique Hotel", "tana-boutique-hotel"],
  ["Auboisvert Lodge", "auboisvert-lodge"],
  ["Lemurs Lodge", "lemurs-lodge"],
  ["JL", "jl"],
  ["Confédération du Tourisme de Madagascar", "confederation-tourisme-madagascar"],
  ["Mangoro Hotel", "mangoro-hotel"],
  ["Haody Madagascar", "haody-madagascar"],
  ["Corail Noir", "corail-noir"],
  ["AREMEC", "aremec"],
  ["Dart Group", "dart-group"],
  ["Grand Café de la Gare", "grand-cafe-de-la-gare"],
  ["Veezit", "veezit"],
  ["Institut d'Excellence Culinaire Guillaume Gomez", "institut-excellence-culinaire"],
  ["Le Dragon Rouge", "le-dragon-rouge"],
  ["Boba Bee", "boba-bee"],
  ["Café-Bistro du Grand Soavina", "cafe-bistro-grand-soavina"],
  ["Le Boulanger", "le-boulanger"],
  ["Valahara Café", "valahara-cafe"],
  ["Soavana", "soavana"],
  ["Lenka", "lenka"],
  ["Iendriko", "iendriko"],
  ["Ortana", "ortana"],
  ["BiJor", "bijor"],
  ["Havoana Land", "havoana-land"],
  ["Zà Bibikely", "za-bibikely"],
  ["ORTVak", "ortvak"],
  ["CanCham", "cancham"],
  ["Nature & Culture Madagascar", "nature-culture-madagascar"],
  ["GassyTour", "gassytour"],
  ["Rencontre avec Dago", "rencontre-avec-dago"],
  ["Dimitile Hôtel & Spa", "dimitile"],
  ["Alizé Voyages", "alize-voyages"],
  ["Echoes of the Forest", "echoes-of-the-forest"],
  ["ARICS Tours", "arics-tours"],
];

/** variant « carres » : ancienne version (vignettes carrées 128 × 128 sur fond de couleur), gardée pour /essai */
export default function Trust({ variant }: { variant?: "carres" } = {}) {
  const squares = variant === "carres";
  return (
    <section className={"trust" + (squares ? " trust--carres" : "")} id={squares ? undefined : "references"} data-reveal>
      {/* Image : /images/confiance-ruban.png */}
      <div className="trust-ribbon" aria-hidden="true"></div>
      <h2 className="trust-title">
        <span>Ils nous ont</span>
        <span>fait confiance</span>
      </h2>
      <div className="trust-strip">
        {/* deux fois la même suite : le défilement boucle sans saut */}
        <ul className="trust-track" style={{ "--n": PARTNERS.length } as React.CSSProperties}>
          {[0, 1].map((k) =>
            PARTNERS.map(([name, slug]) => (
              <li key={k + slug} aria-hidden={k === 1 || undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={squares ? `/images/confiance/${slug}.webp` : `/images/confiance/logos/${slug}.webp`} alt={k === 0 ? name : ""} height={64} loading="eager" decoding="async" draggable={false} title={name} />
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
