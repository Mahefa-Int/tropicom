/**
 * Affiché tout de suite au clic sur un onglet de l'admin, pendant que le serveur prépare la page (1 à 2 s en ligne).
 * Sans ce fichier, rien ne bouge pendant ce temps et l'admin semble planté. Reste dans le cadre (barre latérale visible).
 */
export default function Loading() {
  return (
    <p className="adm-loading" role="status">
      Chargement…
    </p>
  );
}
