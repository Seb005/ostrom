import type { Metadata } from "next";
import { Section, Eyebrow, H1, H2, Lead } from "@/components/Section";
import { CandidatureForm } from "@/components/CandidatureForm";

export const metadata: Metadata = {
  title: "Devenir partenaire",
  description:
    "Gestionnaire chevronné du secteur communautaire québécois ? Joignez Ostrom comme membre‑travailleur de la coopérative.",
};

const profil = [
  "Expérience significative en direction ou gestion d’OBNL communautaire (idéalement 10 ans et plus).",
  "Connaissance intime des réalités du milieu : reddition de comptes, relations avec les bailleurs, gouvernance de CA, gestion d’équipes en sous‑financement.",
  "Capacité de coaching et d’accompagnement (pas seulement de consultation prescriptive).",
  "Intérêt pour l’intelligence collective et le modèle coopératif.",
  "Présence en région : l’objectif est de couvrir progressivement l’ensemble du Québec.",
];

const offres = [
  "La copropriété d’un actif technologique et social en construction.",
  "Un flux de mandats structuré par la plateforme et le réseau coopératif.",
  "Des outils méthodologiques rigoureux (théorie du changement, frameworks d’intervention).",
  "La ristourne annuelle sur les surplus de la coopérative.",
  "L’opportunité de pratiquer son métier de coach tout en contribuant à bâtir une infrastructure durable pour le communautaire.",
];

export default function PartenairesPage() {
  return (
    <>
      <Section>
        <Eyebrow>Devenir partenaire</Eyebrow>
        <H1 className="max-w-4xl">
          Gestionnaire chevronné du communautaire ?<br />
          Devenez membre‑travailleur d’Ostrom.
        </H1>
        <Lead className="mt-8 max-w-3xl">
          Ostrom cherche 3 à 5 premiers experts‑praticiens prêts à co‑fonder la
          coopérative, en particulier en région. Le profil idéal, ci‑dessous,
          est indicatif — si vous hésitez, écrivez‑nous quand même.
        </Lead>
      </Section>

      <Section className="!pt-0">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <H2 className="mb-6">Le profil recherché</H2>
            <ul className="space-y-4">
              {profil.map((p) => (
                <li key={p} className="flex gap-3 text-ink/85">
                  <span aria-hidden className="text-forest mt-1">✓</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <H2 className="mb-6">Ce qu’Ostrom offre</H2>
            <ul className="space-y-4">
              {offres.map((o) => (
                <li key={o} className="flex gap-3 text-ink/85">
                  <span aria-hidden className="text-ocre mt-1">→</span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl border border-line/70 bg-paper p-8 md:p-12">
          <Eyebrow>Manifester votre intérêt</Eyebrow>
          <H2 className="mb-2">Écrivez‑nous.</H2>
          <p className="text-ink/75 mb-10 max-w-2xl">
            Ce formulaire nous donne l’essentiel pour amorcer une conversation
            structurée. Vous aurez ensuite un appel découverte de 45 minutes.
          </p>
          <CandidatureForm />
        </div>
      </Section>
    </>
  );
}
