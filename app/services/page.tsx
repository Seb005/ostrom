import type { Metadata } from "next";
import { Section, Eyebrow, H1, Lead } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { PricingTable } from "@/components/PricingTable";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Quatre services intégrés pour accompagner les OBNL communautaires du Québec : coaching, gouvernance, intérim et supervision de gestion.",
};

export default function ServicesPage() {
  return (
    <>
      <Section>
        <Eyebrow>Services</Eyebrow>
        <H1 className="max-w-4xl">Quatre services intégrés, une même colonne vertébrale.</H1>
        <Lead className="mt-8 max-w-3xl">
          Tous les services sont articulés autour de la théorie du changement
          de chaque organisme client, garantissant la cohérence de chaque
          intervention avec la mission et la gouvernance.
        </Lead>
      </Section>

      <Section className="!pt-0">
        <div className="grid md:grid-cols-2 gap-5">
          <ServiceCard
            number="01"
            title="Coaching de nouveaux gestionnaires"
            summary="Accompagnement structuré des nouvelles directions générales et cadres intermédiaires dans leurs premiers 90 à 365 jours."
            price="2 500 $ à 5 000 $"
            href="/services/coaching"
          />
          <ServiceCard
            number="02"
            title="Accompagnement de CA en crise ou transition"
            summary="Trois niveaux calibrés selon l’urgence : diagnostic éclair, mandat standard ou mandat de restructuration."
            price="5 000 $ à 50 000 $"
            href="/services/ca"
          />
          <ServiceCard
            number="03"
            title="Intérim court de direction générale"
            summary="Occupation temporaire du poste de DG pendant 1 à 6 mois — zone blanche au Québec."
            price="12 000 $ à 20 000 $ / mois"
            href="/services/interim"
          />
          <ServiceCard
            number="04"
            title="Supervision de gestion"
            summary="Accompagnement réflexif longitudinal inspiré du modèle de supervision des ordres professionnels."
            price="3 500 $ à 6 500 $ / an"
            href="/services/supervision"
          />
        </div>
      </Section>

      <Section>
        <Eyebrow>Grille tarifaire</Eyebrow>
        <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight mb-3">
          Au milieu de la fourchette marché — accessible, justifiable.
        </h2>
        <p className="text-ink/75 max-w-3xl mb-10">
          Les services de coaching et de formation sont admissibles à la Mesure
          de formation de la main‑d’œuvre (MFOR) de Services Québec, couvrant
          jusqu’à 75 % des dépenses (plafond de 100 000 $). D’autres leviers
          sont mobilisables : Fondation Chagnon, Fondation McConnell, fonds
          Centraide, budgets formation internes.
        </p>
        <PricingTable />
      </Section>

      <Section>
        <div className="rounded-2xl border border-line/70 p-8 md:p-12 max-w-4xl">
          <h2 className="font-serif text-2xl md:text-3xl font-medium mb-4">
            Une question sur un mandat ?
          </h2>
          <p className="text-ink/75 mb-6">
            Chaque intervention démarre par un échange gratuit de 30 minutes
            pour cerner le besoin et proposer le bon service.
          </p>
          <CTA href="/contact">Nous écrire</CTA>
        </div>
      </Section>
    </>
  );
}
