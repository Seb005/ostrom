import type { Metadata } from "next";
import { Section, Eyebrow, H1, H2, Lead } from "@/components/Section";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Pourquoi une coopérative",
  description:
    "La structure coopérative de solidarité garantit que ceux qui font le travail prennent les décisions. Propriété partagée, ristourne sur les surplus, réserve d’impôt différé.",
};

export default function CooperativePage() {
  return (
    <>
      <Section>
        <Eyebrow>Pourquoi une coopérative de solidarité</Eyebrow>
        <H1 className="max-w-4xl">
          La structure garantit que ceux qui font le travail prennent les décisions.
        </H1>
        <Lead className="mt-8 max-w-3xl">
          Être une coopérative n’est pas un détail : c’est la force d’Ostrom.
          Accompagner des OBNL dans leur gouvernance en étant soi‑même une
          organisation à gouvernance démocratique — c’est la meilleure carte de visite.
        </Lead>
      </Section>

      <Section className="!pt-0">
        <div className="grid md:grid-cols-2 gap-6">
          <Pillar title="Propriété partagée">
            Les experts‑praticiens qui réalisent les mandats sont copropriétaires
            de la coopérative. Cela garantit un engagement et une qualité de
            service que le modèle traditionnel de sous‑traitance ne peut offrir.
          </Pillar>
          <Pillar title="Ristourne sur les surplus">
            Si la coopérative génère des surplus en fin d’année, cet argent est
            redistribué aux membres selon leur implication. Travailler pour
            Ostrom, c’est investir dans son propre actif.
          </Pillar>
          <Pillar title="Réserve d’impôt différé (RID)">
            Mécanisme légal propre aux coopératives qui permet de réinvestir les
            profits dans le développement du logiciel et de la plateforme sans
            imposition immédiate — assurant la croissance durable d’Ostrom.
          </Pillar>
          <Pillar title="Cohérence avec la mission">
            Accompagner des OBNL dans leur gouvernance en étant soi‑même une
            organisation à gouvernance démocratique. On pratique ce qu’on prêche.
          </Pillar>
        </div>
      </Section>

      <Section>
        <Eyebrow>Feuille de route</Eyebrow>
        <H2 className="max-w-3xl mb-10">Trois horizons de développement.</H2>
        <div className="space-y-8">
          <Roadmap
            horizon="Court terme — 0 à 3 mois"
            items={[
              "Valider la marque Ostrom au Registre des entreprises du Québec et à l’OPIC",
              "Constituer la structure légale de la coopérative de solidarité",
              "Identifier 3 à 5 consultants‑pairs affiliés en région",
              "Développer les premiers gabarits de théorie du changement pour les mandats pilotes",
            ]}
          />
          <Roadmap
            horizon="Moyen terme — 3 à 12 mois"
            items={[
              "Lancer l’outil interne en version minimale fonctionnelle",
              "Décrocher 2 à 3 mandats‑phares par service",
              "Produire un livre blanc : Les DG d’OBNL communautaires en 2026",
              "Établir des partenariats avec les Centraide régionaux, le CISSS de l’Abitibi‑Témiscamingue et les CDC",
            ]}
          />
          <Roadmap
            horizon="Long terme — an 2 à 3"
            items={[
              "Évaluer la demande SaaS et commercialiser la plateforme",
              "Développer une offre de formation créditée en partenariat avec l’UQAT",
              "Publier le premier Baromètre annuel de la gestion en OBNL communautaire au Québec",
              "Déployer le réseau de partenaires à l’ensemble du Québec",
            ]}
          />
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl bg-forest text-paper p-10 md:p-16">
          <Eyebrow><span className="text-ocre">Rejoindre</span></Eyebrow>
          <h2 className="font-serif text-3xl md:text-5xl font-medium leading-tight max-w-3xl">
            Bâtissez l’avenir de l’économie sociale avec nous.
          </h2>
          <div className="mt-8">
            <CTA href="/partenaires" variant="secondary" className="!text-paper !border-paper/40 hover:!bg-paper hover:!text-forest">
              Profil recherché
            </CTA>
          </div>
        </div>
      </Section>
    </>
  );
}

function Pillar({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line/70 p-7 bg-paper">
      <h3 className="font-serif text-xl md:text-2xl text-ink mb-3">{title}</h3>
      <p className="text-ink/75 text-sm leading-relaxed">{children}</p>
    </div>
  );
}

function Roadmap({ horizon, items }: { horizon: string; items: string[] }) {
  return (
    <div className="grid md:grid-cols-[240px_1fr] gap-6 md:gap-10 border-t border-line/60 pt-8">
      <h3 className="font-serif text-lg text-forest">{horizon}</h3>
      <ul className="space-y-3 text-ink/80">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden className="text-ocre">→</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
