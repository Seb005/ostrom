import type { Metadata } from "next";
import { ServiceLayout } from "@/components/ServiceLayout";

export const metadata: Metadata = {
  title: "Supervision de gestion",
  description:
    "Accompagnement réflexif longitudinal inspiré du modèle de supervision des ordres professionnels, appliqué à la gestion d’OBNL.",
};

export default function SupervisionPage() {
  return (
    <ServiceLayout
      number="04"
      title="Supervision de gestion"
      tagline="Inspiré du modèle de supervision des ordres professionnels, transposé à la gestion. Un espace réflexif pour développer le jugement managérial et prendre du recul."
      price="3 500 $ à 6 500 $ par an"
    >
      <h2 className="font-serif text-2xl font-medium text-ink">Une zone blanche au Québec</h2>
      <p>
        Aucun acteur du marché québécois ne positionne explicitement la
        supervision de gestion comme service structuré. Ostrom la rend
        accessible aux DG d’OBNL qui cherchent mieux qu’un coaching ponctuel :
        un espace réflexif récurrent, balisé, où analyser les situations vécues.
      </p>

      <h2 className="font-serif text-2xl font-medium text-ink pt-4">Deux formats</h2>
      <div className="grid md:grid-cols-2 gap-4 not-prose">
        <div className="rounded-xl border border-line/70 p-5">
          <div className="text-xs text-ocre uppercase tracking-wider mb-2">Individuelle</div>
          <div className="font-serif text-lg text-ink mb-1">Un‑à‑un</div>
          <div className="text-sm text-forest mb-3">3 500 à 5 000 $ / an</div>
          <p className="text-sm text-ink/75">8 à 10 rencontres par année avec un·e superviseur·e pair.</p>
        </div>
        <div className="rounded-xl border border-line/70 p-5">
          <div className="text-xs text-ocre uppercase tracking-wider mb-2">Codéveloppement</div>
          <div className="font-serif text-lg text-ink mb-1">En groupe</div>
          <div className="text-sm text-forest mb-3">4 500 à 6 500 $ / an</div>
          <p className="text-sm text-ink/75">5 à 7 DG, 8 à 10 rencontres par année. Intelligence collective entre pairs.</p>
        </div>
      </div>

      <h2 className="font-serif text-2xl font-medium text-ink pt-4">Pour qui</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Direction générale d’OBNL en poste depuis 1 an et plus</li>
        <li>DG qui souhaite professionnaliser sa pratique réflexive</li>
        <li>DG isolé·e dans son organisation (unique cadre supérieur)</li>
        <li>Cadres seniors qui veulent développer leur jugement managérial</li>
      </ul>
    </ServiceLayout>
  );
}
