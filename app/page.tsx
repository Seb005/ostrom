import { Section, Eyebrow, H1, H2, Lead } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { ServiceCard } from "@/components/ServiceCard";

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line/50">
        <div className="max-w-6xl mx-auto px-6 pt-20 md:pt-28 pb-16 md:pb-24">
          <Eyebrow>Coopérative de solidarité · En développement</Eyebrow>
          <H1 className="max-w-4xl">
            Redéfinir l’accompagnement des <span className="text-forest">OBNL communautaires</span> du Québec.
          </H1>
          <Lead className="mt-8 max-w-2xl">
            Ostrom est un réseau d’experts‑praticiens qui mettent leur
            expérience terrain au service de leurs pairs. Coaching, gouvernance
            de CA, intérim de direction et supervision de gestion — partout au Québec.
          </Lead>
          <div className="mt-10 flex flex-wrap gap-3">
            <CTA href="/partenaires">Devenir partenaire</CTA>
            <CTA href="/services" variant="secondary">Voir les services</CTA>
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl">
            <Stat value="72 000" label="travailleurs du communautaire" />
            <Stat value="4 500" label="organismes d’action communautaire" />
            <Stat value="20 %" label="en épuisement avant 2020" />
            <Stat value="Loi 27" label="risques psychosociaux à couvrir" />
          </div>
        </div>
      </section>

      <Section>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <Eyebrow>Pourquoi Ostrom</Eyebrow>
            <H2>On a été à votre place.</H2>
          </div>
          <div className="space-y-5 text-ink/80 leading-relaxed">
            <p>
              Le secteur communautaire québécois traverse une convergence de
              pressions structurelles sans précédent : vague de départs à la
              retraite des DG, épuisement professionnel, crises de gouvernance,
              Loi 27 sur les risques psychosociaux, écart salarial persistant.
            </p>
            <p>
              Les consultants académiques n’ont pas la pratique. Les coachs
              génériques n’ont pas le contexte communautaire. Les bénévoles
              retraités n’ont pas la structure. Ostrom réunit des gestionnaires
              chevronnés du milieu qui mettent leur expérience terrain au service
              de leurs pairs.
            </p>
          </div>
        </div>
      </Section>

      <Section className="!py-12">
        <blockquote className="border-l-4 border-forest pl-6 md:pl-10 max-w-4xl">
          <p className="font-serif text-2xl md:text-3xl leading-snug text-ink">
            « Les communautés locales possèdent une capacité d’auto‑organisation
            que les modèles théoriques traditionnels sous‑estiment systématiquement. »
          </p>
          <footer className="mt-4 text-sm text-ink/60">
            Elinor Ostrom, prix Nobel d’économie 2009
          </footer>
        </blockquote>
      </Section>

      <Section>
        <div className="mb-10 max-w-2xl">
          <Eyebrow>Quatre services intégrés</Eyebrow>
          <H2>Tous articulés autour de la théorie du changement de votre organisme.</H2>
        </div>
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
            title="Accompagnement de CA"
            summary="Trois niveaux calibrés selon l’urgence : diagnostic éclair, mandat standard ou mandat de restructuration."
            price="5 000 $ à 50 000 $"
            href="/services/ca"
          />
          <ServiceCard
            number="03"
            title="Intérim court de direction"
            summary="Occupation temporaire du poste de DG pendant 1 à 6 mois lors d’un congé, d’un départ subit ou d’une transition planifiée."
            price="12 000 $ à 20 000 $ / mois"
            href="/services/interim"
          />
          <ServiceCard
            number="04"
            title="Supervision de gestion"
            summary="Accompagnement réflexif longitudinal pour développer le jugement managérial et prendre du recul."
            price="3 500 $ à 6 500 $ / an"
            href="/services/supervision"
          />
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl bg-ink text-paper p-10 md:p-16 relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <p className="uppercase tracking-[0.18em] text-xs font-medium text-ocre mb-5">
              Rejoignez la coopérative
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-medium leading-tight">
              Gestionnaire chevronné du communautaire ? Devenez membre‑travailleur d’Ostrom.
            </h2>
            <p className="mt-6 text-paper/80 text-lg leading-relaxed max-w-2xl">
              Propriété partagée, ristourne sur les surplus, outils méthodologiques
              rigoureux, flux de mandats structuré, réseau pancanadien en construction.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTA href="/partenaires">Profil recherché</CTA>
              <CTA href="/cooperative" variant="ghost" className="text-paper">
                Pourquoi une coop
              </CTA>
            </div>
          </div>
          <div
            aria-hidden
            className="absolute -right-40 -bottom-40 h-[420px] w-[420px] rounded-full bg-forest/30 blur-3xl"
          />
        </div>
      </Section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-3xl md:text-4xl text-forest">{value}</div>
      <div className="text-xs text-ink/60 mt-1 leading-tight">{label}</div>
    </div>
  );
}
