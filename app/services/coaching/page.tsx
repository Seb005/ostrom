import type { Metadata } from "next";
import { ServiceLayout } from "@/components/ServiceLayout";

export const metadata: Metadata = {
  title: "Coaching de nouveaux gestionnaires",
  description:
    "Parcours modulaires de 6 à 12 rencontres pour les nouvelles directions et cadres intermédiaires d’OBNL. Admissible à la MFOR à 75 %.",
};

export default function CoachingPage() {
  return (
    <ServiceLayout
      number="01"
      title="Coaching de nouveaux gestionnaires"
      tagline="Accompagnement structuré des nouvelles directions générales et cadres intermédiaires dans leurs premiers 90 à 365 jours."
      price="2 500 $ à 5 000 $ par parcours"
    >
      <h2 className="font-serif text-2xl font-medium text-ink">Ce que couvre le parcours</h2>
      <p>
        Parcours modulaires de 6, 9 ou 12 rencontres, calibrés selon le rôle
        du gestionnaire et les défis rencontrés. Chaque parcours produit des
        livrables tangibles ancrés dans la théorie du changement de l’organisme.
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Cartographie des parties prenantes</li>
        <li>Plan d’intégration des 90 premiers jours</li>
        <li>Priorisation des chantiers ancrée dans la TdC</li>
        <li>Outils de gouvernance CA‑DG</li>
        <li>Diagnostic de climat d’équipe (si pertinent)</li>
      </ul>

      <h2 className="font-serif text-2xl font-medium text-ink pt-4">Pour qui</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Nouvelle direction générale (moins de 12 mois en poste)</li>
        <li>Cadre intermédiaire qui accède à son premier poste de gestion</li>
        <li>Gestionnaire expérimenté qui change d’organisation</li>
      </ul>

      <h2 className="font-serif text-2xl font-medium text-ink pt-4">Financement</h2>
      <p>
        <strong className="text-ink">Admissible à la Mesure de formation de la main‑d’œuvre (MFOR)</strong> de
        Services Québec, couvrant jusqu’à 75 % des dépenses. D’autres leviers
        sont souvent mobilisables : budgets formation internes, Fondation
        Chagnon, Centraide régional.
      </p>
    </ServiceLayout>
  );
}
