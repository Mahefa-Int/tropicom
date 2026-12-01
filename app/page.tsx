import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Trust from "@/components/Trust";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Proof from "@/components/Proof";
import GalleryCases from "@/components/GalleryCases";
import TestimonialsSection from "@/components/TestimonialsSection";
import Why from "@/components/Why";
import Destinations from "@/components/Destinations";
import Strengths from "@/components/Strengths";
import Journey from "@/components/Journey";
import Observatory from "@/components/Observatory";
import Faq from "@/components/Faq";
import ContactCta from "@/components/ContactCta";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { asc, eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { parseDetails } from "@/lib/cases";

/** « Ce que ça change, concrètement. » : 8 réalisations au plus dans la galerie horizontale,
 *  les premières publiées dans l'ordre de la page Réalisations (admin → Réalisations). Grande photo = photo principale,
 *  sur mobile = vignette. Relu à chaque enregistrement dans l'admin (revalidatePath). */
const HOME_MAX = 8;
async function homeCases() {
  const rows = await db
    .select()
    .from(schema.caseStudies)
    .where(eq(schema.caseStudies.status, "published"))
    .orderBy(asc(schema.caseStudies.sortOrder), asc(schema.caseStudies.id))
    .limit(HOME_MAX)
    .catch((e) => {
      console.error("Accueil : réalisations indisponibles", e);
      return [];
    });
  const cases = rows
    .map((r) => {
      const d = parseDetails(r.details);
      const image = r.coverUrl || d.thumb || "";
      return { href: `/realisations/${r.slug}`, client: r.client || r.title, image, imageSm: d.thumb || image };
    })
    .filter((c) => c.image);
  return cases.length ? cases : FALLBACK_CASES;
}

/** si aucune réalisation publiée (ou base indisponible) : les 3 exemples d'origine */
const FALLBACK_CASES = [
  { href: "/realisations", client: "Grand Hotel Diego", image: "/images/cas/plein/grand-hotel-diego.webp", imageSm: "/images/cas/plein/grand-hotel-diego-sm.webp" },
  { href: "/realisations", client: "Echoes of the Forest", image: "/images/cas/plein/echoes-of-the-forest.webp", imageSm: "/images/cas/plein/echoes-of-the-forest-sm.webp" },
  { href: "/realisations", client: "Calumma Travel Madagascar", image: "/images/cas/plein/calumma-travel-madagascar.webp", imageSm: "/images/cas/plein/calumma-travel-madagascar-sm.webp" },
];

/** données structurées (Google) : l'agence, ses coordonnées et sa page Facebook */
const SITE_URL = process.env.SITE_URL || "https://www.tropicomagency.com";
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Tropi'Com",
  alternateName: "Tropi'Com Agency Madagascar",
  description: "Agence de marketing digital et d'automatisation dédiée aux hôtels, lodges et tour-opérateurs de l'océan Indien.",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-tropicom.webp`,
  image: `${SITE_URL}/opengraph-image.jpg`,
  email: "admin@tropicomagency.com",
  telephone: "+261386049449",
  address: { "@type": "PostalAddress", streetAddress: "III G Bis Andrefan'Ambohijanahary", addressLocality: "Antananarivo", postalCode: "101", addressCountry: "MG" },
  areaServed: ["Madagascar", "La Réunion", "Maurice", "Seychelles", "Océan Indien"],
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" }],
  sameAs: ["https://www.facebook.com/share/1DcJ6iKm27/?mibextid=wwXIfr"],
};

export default async function Home() {
  const cases = await homeCases();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Trust />
        {/* « Ce que ça change, concrètement. » : titre + galerie horizontale des études de cas */}
        <Proof />
        <GalleryCases cases={cases} intro={false} outro={false} full />
        <Services />
        <Stats />
        <TestimonialsSection />
        {/* Pourquoi → atouts → destinations, reliés par une seule ligne */}
        <Journey>
          <Why />
          <Strengths />
          <Destinations />
        </Journey>
        <Observatory />
        <Faq />
        <ContactCta />
      </main>
      <Footer />
      {/* Ajoute .in-view aux sections [data-reveal] quand elles arrivent à l'écran */}
      <RevealObserver />
    </>
  );
}
