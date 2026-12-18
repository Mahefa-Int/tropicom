import type { Metadata } from "next";
import LegalPage, { LegalFacts } from "@/components/LegalPage";
import { CONTACT } from "@/lib/contact";
import { LEGAL } from "@/lib/legal";

/** Politique de confidentialité : texte fourni par l'agence (décembre 2026), e-mail aligné sur celui du site. */
export const metadata: Metadata = {
  alternates: { canonical: "/politique-de-confidentialite" },
  title: { absolute: "Politique de confidentialité | Tropi’Com Agency" },
  description:
    "Comment Tropi’Com Agency collecte, utilise et conserve les données envoyées par les formulaires du site, et comment exercer vos droits sur ces données.",
};

const mail = <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>;

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité" updated="décembre 2026">
      <section>
        <p>
          {LEGAL.name} accorde une grande importance à la protection de vos données personnelles. La présente politique vous informe
          de la manière dont nous collectons, utilisons et protégeons vos données dans le cadre de l’utilisation de notre site web (
          <a href="https://www.tropicomagency.com/">https://www.tropicomagency.com/</a>), qui a pour objet de présenter l’agence, ses
          services et ses réalisations, et de permettre aux visiteurs de nous contacter.
        </p>
      </section>

      <section>
        <h2>1. Responsable du traitement</h2>
        <LegalFacts
          rows={[
            ["Entreprise", LEGAL.name],
            ["Forme juridique", "Entreprise individuelle (EI)"],
            ["Représentant légal", LEGAL.owner],
            ["Siège social", LEGAL.address],
            ["Email", mail],
            ["Téléphone", LEGAL.phone],
          ]}
        />
      </section>

      <section>
        <h2>2. Données collectées</h2>
        <p>Dans le cadre de votre utilisation du site, nous sommes susceptibles de collecter les données suivantes&nbsp;:</p>
        <p>
          <strong>Via le formulaire de contact&nbsp;:</strong>
        </p>
        <ul>
          <li>Nom et prénom</li>
          <li>Adresse email</li>
          <li>Numéro de téléphone</li>
          <li>Nom de l’entreprise (le cas échéant)</li>
          <li>Contenu de votre message</li>
        </ul>
        <p>
          <strong>Via la navigation sur le site&nbsp;:</strong>
        </p>
        <ul>
          <li>Adresse IP</li>
          <li>Type de navigateur et appareil</li>
          <li>Pages visitées et durée de visite</li>
          <li>Données de cookies (voir section 6)</li>
        </ul>
        <p>Aucune donnée de paiement ni pièce d’identité n’est collectée via le site.</p>
      </section>

      <section>
        <h2>3. Finalités du traitement</h2>
        <p>Vos données personnelles sont collectées et utilisées pour les finalités suivantes&nbsp;:</p>
        <ul>
          <li>Répondre à vos demandes de contact et de renseignements</li>
          <li>Vous adresser des propositions commerciales ou devis relatifs à nos services</li>
          <li>Assurer la gestion de la relation client</li>
          <li>Mesurer l’audience et améliorer le site et l’expérience utilisateur</li>
          <li>Respecter nos obligations légales et réglementaires</li>
        </ul>
      </section>

      <section>
        <h2>4. Base légale du traitement</h2>
        <p>Le traitement de vos données repose sur les bases légales suivantes&nbsp;:</p>
        <ul>
          <li>Votre consentement (formulaire de contact, cookies non essentiels)</li>
          <li>L’exécution de mesures précontractuelles ou d’un contrat (devis, prestations)</li>
          <li>Le respect d’obligations légales applicables à notre activité</li>
          <li>Notre intérêt légitime à améliorer nos services et à assurer la sécurité du site</li>
        </ul>
      </section>

      <section>
        <h2>5. Destinataires des données</h2>
        <p>
          Les données collectées sont destinées exclusivement à {LEGAL.name} et, le cas échéant, à ses prestataires techniques
          strictement nécessaires au fonctionnement du site (hébergement, messagerie, outils de mesure d’audience).
        </p>
        <p>
          Ces prestataires sont tenus de traiter vos données de manière confidentielle et uniquement pour les besoins de la
          prestation. {LEGAL.name} ne vend ni ne loue vos données personnelles à des tiers à des fins commerciales.
        </p>
        <p>Outils tiers utilisés&nbsp;: Google Analytics, Meta Pixel, Brevo</p>
      </section>

      <section>
        <h2>6. Cookies</h2>
        <p>
          Un cookie est un petit fichier texte déposé sur votre appareil lors de la visite du site. Nous utilisons des cookies
          pour&nbsp;:
        </p>
        <ul>
          <li>Assurer le bon fonctionnement du site (cookies techniques, obligatoires)</li>
          <li>Mesurer l’audience et analyser la fréquentation du site (cookies analytiques)</li>
        </ul>
        <p>
          Les cookies non strictement nécessaires sont déposés uniquement avec votre consentement, recueilli via le bandeau de
          gestion des cookies affiché lors de votre première visite.
        </p>
        <p>
          Vous pouvez modifier vos préférences à tout moment via{" "}
          <a href="https://www.axept.io/fr/" target="_blank" rel="noreferrer">https://www.axept.io/fr/</a>
        </p>
      </section>

      <section>
        <h2>7. Durée de conservation</h2>
        <p>
          Vos données personnelles sont conservées pour la durée strictement nécessaire aux finalités pour lesquelles elles ont été
          collectées&nbsp;:
        </p>
        <ul>
          <li>Données de contact et de prospection&nbsp;: 3 ans à compter du dernier contact</li>
          <li>Données contractuelles et de facturation&nbsp;: durée légale de conservation applicable</li>
          <li>Données de navigation et cookies analytiques&nbsp;: 13 mois maximum</li>
        </ul>
      </section>

      <section>
        <h2>8. Vos droits</h2>
        <p>
          Conformément à la réglementation applicable en matière de protection des données personnelles, vous disposez des droits
          suivants&nbsp;:
        </p>
        <ul>
          <li>Droit d’accès&nbsp;: obtenir une copie de vos données personnelles</li>
          <li>Droit de rectification&nbsp;: corriger des données inexactes ou incomplètes</li>
          <li>Droit à l’effacement&nbsp;: demander la suppression de vos données</li>
          <li>Droit d’opposition&nbsp;: vous opposer au traitement de vos données</li>
          <li>Droit à la limitation&nbsp;: demander la restriction du traitement</li>
        </ul>
        <p>Pour exercer ces droits, vous pouvez nous contacter&nbsp;:</p>
        <LegalFacts
          rows={[
            ["Email", mail],
            ["Courrier", LEGAL.address],
          ]}
        />
        <p>Nous nous engageons à répondre à votre demande dans un délai raisonnable, n’excédant pas un mois.</p>
      </section>

      <section>
        <h2>9. Sécurité des données</h2>
        <p>
          {LEGAL.name} met en œuvre les mesures techniques et organisationnelles appropriées pour protéger vos données personnelles
          contre tout accès non autorisé, perte, destruction ou divulgation. Le site est accessible via le protocole sécurisé HTTPS.
        </p>
      </section>

      <section>
        <h2>10. Modifications de la politique</h2>
        <p>
          La présente politique de confidentialité peut être mise à jour à tout moment pour refléter les évolutions légales ou nos
          pratiques. La date de dernière mise à jour est indiquée en haut du document.
        </p>
      </section>

      <section>
        <h2>11. Contact</h2>
        <p>Pour toute question relative à la présente politique ou à la gestion de vos données personnelles&nbsp;:</p>
        <LegalFacts
          rows={[
            ["Email", mail],
            ["Téléphone", LEGAL.phone],
            ["Adresse", LEGAL.address],
          ]}
        />
      </section>
    </LegalPage>
  );
}
