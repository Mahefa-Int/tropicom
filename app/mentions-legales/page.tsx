import type { Metadata } from "next";
import LegalPage, { LegalFacts } from "@/components/LegalPage";
import { CONTACT } from "@/lib/contact";
import { LEGAL } from "@/lib/legal";

/** Mentions légales : texte fourni par l'agence (décembre 2026), e-mail aligné sur celui du site. */
export const metadata: Metadata = {
  alternates: { canonical: "/mentions-legales" },
  title: { absolute: "Mentions légales | Tropi’Com Agency" },
  description:
    "Mentions légales du site tropicomagency.com : éditeur, hébergement, propriété intellectuelle, responsabilité, données personnelles et droit applicable.",
};

const mail = <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>;

export default function MentionsLegalesPage() {
  return (
    <LegalPage title="Mentions légales">
      <section>
        <h2>1. Éditeur du site</h2>
        <p>
          Le site <a href="https://www.tropicomagency.com/">https://www.tropicomagency.com/</a> est édité par&nbsp;:
        </p>
        <LegalFacts
          rows={[
            ["Nom commercial", LEGAL.name],
            ["Forme juridique", `Entreprise individuelle (EI) — ${LEGAL.owner}, entrepreneur individuel`],
            ["Siège social", LEGAL.address],
            ["NIF", "3003313287"],
            ["Numéro STAT", "90001 11 2019 0 01885"],
            ["Immatriculation RCS", "Antananarivo, Madagascar"],
            ["Numéro de TVA", "Non applicable"],
            ["Email", mail],
            ["Site web", <a key="w" href="https://www.tropicomagency.com/">https://www.tropicomagency.com/</a>],
            ["Téléphone", LEGAL.phone],
          ]}
        />
        <LegalFacts
          rows={[
            ["Directeur de la publication", LEGAL.owner],
            ["Responsable de la rédaction", LEGAL.owner],
          ]}
        />
      </section>

      <section>
        <h2>2. Hébergement</h2>
        <p>Le site est hébergé par&nbsp;:</p>
        <LegalFacts
          rows={[
            ["Hébergeur", "PlanetHoster Inc."],
            ["Adresse", "4416 Louis-B.-Mayer, Laval (Québec) H7P 0G1, Canada"],
            ["Site web", <a key="p" href="https://www.planethoster.com" target="_blank" rel="noreferrer">https://www.planethoster.com</a>],
          ]}
        />
      </section>

      <section>
        <h2>3. Création du site</h2>
        <LegalFacts
          rows={[
            ["Conception et réalisation", "Tropi’Com Agency"],
            ["Site web", <a key="w" href="https://www.tropicomagency.com/">https://www.tropicomagency.com/</a>],
          ]}
        />
      </section>

      <section>
        <h2>4. Propriété intellectuelle</h2>
        <p>
          L’ensemble du contenu présent sur ce site, incluant, de façon non limitative, les textes, images, graphismes, logos, icônes,
          vidéos, éléments téléchargeables, structure du site et mise en page, est la propriété exclusive de {LEGAL.name}, sauf
          mentions contraires.
        </p>
        <p>
          Les réalisations présentées sur le site restent la propriété de leurs titulaires respectifs (clients de {LEGAL.name}) et
          sont reproduites avec leur accord.
        </p>
        <p>
          Toute reproduction, représentation, modification, publication, adaptation, totale ou partielle, de tout ou partie des
          éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans l’autorisation écrite préalable de{" "}
          {LEGAL.name}.
        </p>
        <p>
          Toute exploitation non autorisée du site ou de l’un de ses éléments pourra faire l’objet de poursuites conformément à la
          réglementation en vigueur.
        </p>
      </section>

      <section>
        <h2>5. Responsabilité</h2>
        <p>
          {LEGAL.name} s’efforce de fournir sur ce site des informations aussi précises que possible. Toutefois, elle ne pourra être
          tenue responsable des omissions, inexactitudes ou carences dans la mise à jour des informations.
        </p>
        <p>
          Les informations présentes sur le site (services, réalisations, présentation de l’activité) sont communiquées à titre
          indicatif et sont susceptibles d’évoluer à tout moment sans préavis.
        </p>
        <p>
          {LEGAL.name} ne pourra être tenue responsable de dommages directs ou indirects causés au matériel de l’utilisateur lors de
          l’accès au site, ni de toute interruption, bug ou indisponibilité temporaire du service.
        </p>
      </section>

      <section>
        <h2>6. Liens hypertextes</h2>
        <p>
          Le site peut contenir des liens hypertextes vers d’autres sites (réseaux sociaux, sites de clients, etc.). {LEGAL.name} ne
          peut être tenue responsable du contenu de ces sites externes ni des éventuels dommages pouvant résulter de leur
          consultation.
        </p>
        <p>
          La création de liens vers le présent site est autorisée sous réserve qu’elle ne porte pas atteinte à l’image de{" "}
          {LEGAL.name} et qu’elle ne crée aucune confusion sur la source des contenus.
        </p>
      </section>

      <section>
        <h2>7. Données personnelles</h2>
        <p>
          Les données personnelles éventuellement collectées sur ce site sont traitées par {LEGAL.name} dans le cadre de la gestion
          des demandes envoyées via le formulaire de contact, de la relation commerciale et, le cas échéant, de la mesure
          d’audience.
        </p>
        <p>
          Les données collectées sont strictement limitées à ce qui est nécessaire au traitement des demandes. Elles sont destinées
          uniquement à {LEGAL.name} et ne sont ni vendues ni cédées à des tiers, sauf obligation légale ou nécessité technique.
        </p>
        <p>
          Conformément à la réglementation applicable en matière de protection des données personnelles, vous pouvez exercer vos
          droits d’accès, de rectification, d’effacement, d’opposition et de limitation du traitement en écrivant à&nbsp;:
        </p>
        <p>
          <strong>{LEGAL.name}</strong>
        </p>
        <LegalFacts
          rows={[
            ["Email", mail],
            ["Adresse", LEGAL.address],
          ]}
        />
        <p>
          Pour en savoir plus sur la gestion de vos données personnelles, vous pouvez consulter notre{" "}
          <a href="/politique-de-confidentialite">Politique de confidentialité</a>.
        </p>
      </section>

      <section>
        <h2>8. Cookies</h2>
        <p>
          Le site peut utiliser des cookies ou traceurs pour assurer son bon fonctionnement, améliorer l’expérience utilisateur et
          réaliser des statistiques de fréquentation.
        </p>
        <p>
          Lorsque cela est requis par la réglementation, le dépôt de cookies non strictement nécessaires est soumis au consentement
          préalable de l’utilisateur.
        </p>
        <p>
          Vous pouvez à tout moment modifier vos préférences en matière de cookies via{" "}
          <a href="https://www.axept.io/fr/" target="_blank" rel="noreferrer">https://www.axept.io/fr/</a>
        </p>
      </section>

      <section>
        <h2>9. Droit applicable</h2>
        <p>Le présent site est soumis au droit malgache.</p>
        <p>
          En cas de litige, et à défaut de résolution amiable, les tribunaux compétents seront ceux du ressort du Tribunal
          d’Antananarivo, sauf dispositions légales contraires.
        </p>
      </section>

      <section>
        <h2>10. Contact</h2>
        <p>Pour toute question concernant le site ou son contenu, vous pouvez nous contacter&nbsp;:</p>
        <LegalFacts
          rows={[
            ["Email", mail],
            ["Téléphone", LEGAL.phone],
          ]}
        />
      </section>
    </LegalPage>
  );
}
