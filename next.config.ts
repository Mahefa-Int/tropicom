import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** l'ancienne page Expertises est supprimée : son adresse mène à la section « 05 Expertises » de l'accueil */
  async redirects() {
    return [{ source: "/expertises", destination: "/#expertises", permanent: true }];
  },
  experimental: {
    /**
     * Styles intégrés dans la page (balise <style>) au lieu d'un fichier CSS séparé :
     * supprime une requête qui bloque l'affichage (gain net sur mobile et avec un serveur lointain).
     */
    inlineCss: true,
  },
};

export default nextConfig;
