import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AgencyHero from "@/components/AgencyHero";
import AgencyStory from "@/components/AgencyStory";
import AgencyClick from "@/components/AgencyClick";
import AgencyToday from "@/components/AgencyToday";
import AgencyValues from "@/components/AgencyValues";
import AgencyJoin from "@/components/AgencyJoin";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export const metadata: Metadata = {
  alternates: { canonical: "/agence/notre-histoire" },
  title: { absolute: "Notre histoire : agence née à Madagascar | Tropi’Com" },
  description:
    "Tropi’Com est née à Antananarivo d’un constat : les plus belles adresses de l’océan Indien sont les moins visibles. Découvrez notre histoire.",
};

export default function NotreHistoirePage() {
  return (
    <>
      <Navbar />
      <main>
        <AgencyHero />
        <AgencyStory />
        <AgencyClick />
        <AgencyToday />
        <AgencyValues />
        <AgencyJoin />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
