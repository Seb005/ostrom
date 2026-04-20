import type { Metadata } from "next";
import { ServiceLayout } from "@/components/ServiceLayout";

export const metadata: Metadata = {
  title: "Intérim court de direction générale",
  description:
    "Occupation temporaire du poste de DG pendant 1 à 6 mois lors d’un congé, d’un départ subit ou d’une transition planifiée. Zone blanche au Québec.",
};

export default function InterimPage() {
  return (
    <ServiceLayout
      number="03"
      title="Intérim court de direction générale"
      tagline="Un seul professionnel au Québec offre ce service de façon structurée dans le communautaire. Ostrom en fait un service régulier, partout sur le territoire."
      price="12 000 $ à 20 000 $ par mois"
    >
      <h2 className="font-serif text-2xl font-medium text-ink">Quand l’utiliser</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Congé de maladie de la direction</li>
        <li>Congé de maternité ou parental</li>
        <li>Départ subit (démission, congédiement)</li>
        <li>Période de transition planifiée entre deux DG</li>
        <li>Sabbatique stratégique</li>
      </ul>

      <h2 className="font-serif text-2xl font-medium text-ink pt-4">Ce qu’un intérim d’Ostrom garantit</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Maintien des opérations courantes sans perte de qualité</li>
        <li>Stabilité de l’équipe pendant la transition</li>
        <li>Documentation et transfert de connaissance structurés</li>
        <li>Accompagnement du CA dans le processus de dotation de la nouvelle DG</li>
        <li>Rapport de sortie détaillé à la nouvelle DG et au CA</li>
      </ul>

      <h2 className="font-serif text-2xl font-medium text-ink pt-4">Durée</h2>
      <p>
        1 à 6 mois selon les besoins. Tarification mensuelle ajustée à la
        taille de l’organisme, sa complexité opérationnelle et le volume
        horaire requis (temps plein ou temps partiel).
      </p>
    </ServiceLayout>
  );
}
