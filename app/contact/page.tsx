import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: { absolute: "Contact et diagnostic offert, Antananarivo | Tropi’Com" },
  description:
    "Parlez-nous de votre hôtel, lodge ou circuit : formulaire, e-mail, téléphone ou WhatsApp. L’équipe Tropi’Com vous répond sous 48 h, du lundi au vendredi.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
