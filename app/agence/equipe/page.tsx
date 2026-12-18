import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import TeamHero from "@/components/TeamHero";
import TeamDirection from "@/components/TeamDirection";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export const metadata: Metadata = {
  alternates: { canonical: "/agence/equipe" },
  title: { absolute: "L’équipe : spécialistes du marketing touristique | Tropi’Com" },
  description:
    "Stratégie, direction artistique, production, acquisition, technologie : rencontrez l’équipe Tropi’Com et votre interlocuteur dédié à Antananarivo.",
};

export default function EquipePage() {
  return (
    <>
      <Navbar />
      <main>
        <TeamHero />
        <TeamDirection />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
