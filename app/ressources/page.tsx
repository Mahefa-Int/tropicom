import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Resources from "@/components/Resources";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export const metadata: Metadata = {
  alternates: { canonical: "/ressources" },
  title: { absolute: "Observatoire et guides du tourisme digital | Tropi’Com" },
  description:
    "L’Observatoire 2026 du digital touristique de l’océan Indien et des guides gratuits pour hôteliers : avis clients, réservation directe, contenus, fiches.",
};

export default function RessourcesPage() {
  return (
    <>
      <Navbar />
      <main>
        <Resources />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
