import type { Metadata } from "next";
import { ServiceLayout } from "@/components/ServiceLayout";

export const metadata: Metadata = {
  title: "Accompagnement de CA en crise ou transition",
  description:
    "Trois niveaux calibrés selon l’urgence : diagnostic éclair, mandat standard, restructuration. Conflits, crises financières, dénonciations, fusions.",
};

export default function CaPage() {
  return (
    <ServiceLayout
      number="02"
      title="Accompagnement de conseils d’administration en crise ou transition"
      tagline="Les crises de gouvernance médiatisées — Musée des beaux‑arts de Montréal, Faubourg Mena’Sen — signalent un déficit d’accompagnement spécialisé. Ostrom comble ce vide."
      price="5 000 $ à 50 000 $ selon le mandat"
    >
      <h2 className="font-serif text-2xl font-medium text-ink">Trois niveaux calibrés selon l’urgence</h2>

      <div className="grid md:grid-cols-3 gap-4 not-prose">
        <Tier
          level="Diagnostic éclair"
          duration="2 à 4 semaines"
          price="5 000 à 8 000 $"
          desc="Cartographie rapide de la situation, recommandations priorisées, plan d’action 90 jours."
        />
        <Tier
          level="Mandat standard"
          duration="3 mois"
          price="15 000 à 25 000 $"
          desc="Accompagnement soutenu du CA, médiation, refonte de politiques, gestion de la relation DG‑CA."
        />
        <Tier
          level="Restructuration"
          duration="6 mois"
          price="30 000 à 50 000 $"
          desc="Mandat complet de refondation de la gouvernance : règlements, comités, relève, plan stratégique."
        />
      </div>

      <h2 className="font-serif text-2xl font-medium text-ink pt-4">Situations couvertes</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Conflit DG‑président·e</li>
        <li>CA dysfonctionnel (absentéisme, factions, paralysie décisionnelle)</li>
        <li>Dénonciations internes</li>
        <li>Crise financière</li>
        <li>Révision stratégique majeure</li>
        <li>Fusion ou intégration avec un autre organisme</li>
      </ul>
    </ServiceLayout>
  );
}

function Tier({
  level,
  duration,
  price,
  desc,
}: {
  level: string;
  duration: string;
  price: string;
  desc: string;
}) {
  return (
    <div className="rounded-xl border border-line/70 p-5">
      <div className="text-xs text-ocre uppercase tracking-wider mb-2">{duration}</div>
      <div className="font-serif text-lg text-ink mb-1">{level}</div>
      <div className="text-sm text-forest mb-3">{price}</div>
      <p className="text-sm text-ink/75 leading-relaxed">{desc}</p>
    </div>
  );
}
