import type { Metadata } from "next";
import { Section, Eyebrow, H1, H2, Lead } from "@/components/Section";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Notre approche",
  description:
    "La théorie du changement comme colonne vertébrale des interventions. Les huit principes d’Elinor Ostrom appliqués à la gouvernance des OBNL communautaires.",
};

const principes = [
  { n: "1", t: "Frontières clairement définies", d: "Qui est membre, qui ne l’est pas, sur quelle ressource porte la gouvernance." },
  { n: "2", t: "Règles adaptées au contexte local", d: "Pas de copier‑coller de gouvernance. Les règles émergent du terrain." },
  { n: "3", t: "Participation des membres", d: "Les personnes affectées par les règles participent à leur élaboration." },
  { n: "4", t: "Mécanismes de surveillance", d: "Suivi régulier, transparent, par des personnes redevables à la communauté." },
  { n: "5", t: "Sanctions graduées", d: "Réponses proportionnées aux manquements, pas tout‑ou‑rien." },
  { n: "6", t: "Résolution des conflits", d: "Mécanismes accessibles, rapides, peu coûteux pour trancher les désaccords." },
  { n: "7", t: "Droit de s’organiser", d: "La communauté a le pouvoir reconnu de créer ses propres règles." },
  { n: "8", t: "Emboîtement des niveaux", d: "La gouvernance locale s’inscrit dans des structures de gouvernance plus larges." },
];

export default function ApprochePage() {
  return (
    <>
      <Section>
        <Eyebrow>Notre approche</Eyebrow>
        <H1 className="max-w-4xl">
          La théorie du changement de <em className="italic">votre</em> organisme — pas celle du bailleur — comme colonne vertébrale.
        </H1>
        <Lead className="mt-8 max-w-3xl">
          L’innovation centrale d’Ostrom : un outil numérique interne qui place
          la théorie du changement de chaque organisme au cœur de toutes les
          interventions. Chaque geste de coaching, chaque décision du CA, chaque
          priorisation est ancré dans les valeurs, la vision et la TdC validée
          par le conseil d’administration.
        </Lead>
      </Section>

      <Section className="!pt-0">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <H2>Ce que l’outil permet</H2>
          </div>
          <ul className="space-y-4 text-ink/85">
            <li className="border-l-2 border-forest pl-4"><strong>Un tableau de bord de gouvernance stratégique</strong> pour le CA, aligné sur sa propre TdC.</li>
            <li className="border-l-2 border-forest pl-4"><strong>Une feuille de route priorisée</strong> pour le nouveau gestionnaire — pas une liste de tâches.</li>
            <li className="border-l-2 border-forest pl-4"><strong>La traçabilité des interventions</strong> : chaque action renvoie à un élément précis de la théorie du changement.</li>
            <li className="border-l-2 border-forest pl-4"><strong>Des alertes de dérive de mission</strong> (mission drift) quand les décisions s’éloignent des valeurs.</li>
            <li className="border-l-2 border-forest pl-4"><strong>Le pilotage du CA</strong> en référence à sa propre théorie du changement, pas à celle du bailleur.</li>
          </ul>
        </div>
      </Section>

      <Section>
        <Eyebrow>Framework méthodologique</Eyebrow>
        <H2 className="max-w-4xl mb-6">Une méta‑structure rigoureuse, ancrée dans la recherche internationale.</H2>
        <p className="text-ink/80 max-w-3xl leading-relaxed">
          Après analyse de douze frameworks internationaux, Ostrom retient une méta‑structure modulaire qui combine :
        </p>
        <ul className="mt-6 space-y-3 text-ink/80 max-w-3xl">
          <li>— <strong>ActKnowledge</strong> : graphe de préconditions avec hypothèses explicites.</li>
          <li>— <strong>Outcome Mapping</strong> (CRDI) : couche comportementale pour les partenaires limitrophes.</li>
          <li>— <strong>Most Significant Change</strong> : collecte de récits comme pont entre la base et la gouvernance.</li>
          <li>— <strong>Approche capabilitaire</strong> (Sen, Nussbaum) : garde‑fou éthique.</li>
        </ul>
      </Section>

      <Section>
        <Eyebrow>Elinor Ostrom</Eyebrow>
        <H2 className="max-w-4xl">Les huit principes de gouvernance des communs — un manuel de gouvernance d’OBNL.</H2>
        <p className="mt-6 text-ink/75 max-w-3xl">
          Ostrom porte le nom d’Elinor Ostrom, première femme lauréate du prix
          Nobel d’économie (2009). Ses travaux ont démontré que les communautés
          peuvent gouverner elles‑mêmes leurs ressources communes — avec les
          bonnes règles, la confiance mutuelle et des mécanismes de décision
          collectifs.
        </p>
        <div className="mt-10 grid md:grid-cols-2 gap-4">
          {principes.map((p) => (
            <div key={p.n} className="rounded-xl border border-line/70 p-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-serif text-ocre text-sm tracking-widest">{p.n}</span>
                <h3 className="font-serif text-lg text-ink">{p.t}</h3>
              </div>
              <p className="text-sm text-ink/75 leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-2xl border border-line/70 p-8 md:p-12 max-w-4xl">
          <H2 className="mb-4">Une ambition logicielle</H2>
          <p className="text-ink/80 leading-relaxed">
            À terme, notre outil interne a vocation à devenir une plateforme
            SaaS commercialisable à d’autres cabinets‑conseils et directement
            aux OBNL, créant un revenu récurrent pour la coopérative. Une
            boutique de documents modèles (politiques de travail, guides de
            gouvernance) complète l’offre.
          </p>
          <div className="mt-6">
            <CTA href="/partenaires">Bâtir la plateforme avec nous</CTA>
          </div>
        </div>
      </Section>
    </>
  );
}
