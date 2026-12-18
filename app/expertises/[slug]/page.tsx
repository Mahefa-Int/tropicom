import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ExpertiseDetail from "@/components/ExpertiseDetail";
import ExpertisesNav from "@/components/ExpertisesNav";
import ExpertisesCta from "@/components/ExpertisesCta";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { EXPERTISES } from "@/lib/expertises";
import { CONTENT } from "@/lib/expertises-content";

/**
 * Page d'une expertise (sous-menu « Expertises ») : ouverture, liste, rubriques du pôle, autres expertises, appel à l'action.
 */
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return EXPERTISES.map((e) => ({ slug: e.slug }));
}

/** titre d'onglet et description Google de chaque pôle (audit SEO, version cible) */
const SEO: Record<string, { title: string; description: string }> = {
  marque: {
    title: "Identité de marque pour hôtels et lodges | Tropi’Com",
    description:
      "Plateforme de marque, logo, charte, nommage et déclinaisons pour hôtels, lodges et tour-opérateurs de l’océan Indien. Une identité qui justifie votre prix.",
  },
  contenu: {
    title: "Shooting photo et vidéo d’hôtel à Madagascar | Tropi’Com",
    description:
      "Content Sprint : 2 à 4 jours de tournage photo, vidéo et drone dans votre hôtel ou lodge, livraison sous 15 jours. Trois mois de contenu pour vos canaux.",
  },
  acquisition: {
    title: "Réservations directes d’hôtel : SEO, Ads, CRM | Tropi’Com",
    description:
      "Site, SEO, Google Hotel Ads, e-mailing : nous mesurons chaque action au coût d’une réservation directe, comparé aux commissions versées aux plateformes.",
  },
  academy: {
    title: "Formation marketing digital pour l’hôtellerie | Tropi’Com",
    description:
      "Réseaux sociaux, e-mailing, contenu, e-réputation : formez vos équipes hôtelières sur site ou à distance, avec 30 jours de suivi. Tropi’Com Academy.",
  },
  labs: {
    title: "Chatbot WhatsApp et IA pour hôtels, en 4 langues | Tropi’Com",
    description:
      "Agent conversationnel sur votre site et WhatsApp, veille d’e-réputation, réponses aux avis validées par vos équipes : l’IA conçue pour l’hôtellerie, RGPD.",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = EXPERTISES.find((x) => x.slug === slug);
  if (!e) return {};
  const seo = SEO[e.slug];
  return {
    title: seo ? { absolute: seo.title } : `${e.label} — Expertises`,
    description: seo?.description ?? `${e.full} : ${e.promise}`,
    alternates: { canonical: `/expertises/${e.slug}` },
  };
}

export default async function ExpertisePage({ params }: Props) {
  const { slug } = await params;
  const e = EXPERTISES.find((x) => x.slug === slug);
  const c = CONTENT[slug];
  if (!e || !c) notFound();

  return (
    <>
      <Navbar />
      <main>
        <ExpertiseDetail e={e} c={c} />
        <ExpertisesNav current={e.slug} />
        <ExpertisesCta />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
