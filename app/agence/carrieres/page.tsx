import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { CareersHero, CareersMindset, CareersOffer } from "@/components/Careers";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export const metadata: Metadata = {
  alternates: { canonical: "/agence/carrieres" },
  title: { absolute: "Carrières : rejoindre une agence tourisme | Tropi’Com" },
  description:
    "Rejoignez Tropi’Com à Antananarivo : projets pour hôtels et lodges de l’océan Indien, tournages sur site. Postes ouverts et candidature spontanée.",
};

export default function CarrieresPage() {
  return (
    <>
      <Navbar />
      <main>
        <CareersHero />
        <CareersMindset />
        <CareersOffer />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
