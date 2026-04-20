import type { Metadata } from "next";
import { Section, Eyebrow, H1, Lead } from "@/components/Section";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Message reçu",
  robots: { index: false, follow: false },
};

export default function MerciPage() {
  return (
    <Section>
      <Eyebrow>Message reçu</Eyebrow>
      <H1 className="max-w-3xl">Merci. Nous revenons vers vous rapidement.</H1>
      <Lead className="mt-8 max-w-2xl">
        Votre message a bien été transmis à Sébastien Bélisle. Un accusé de
        réception vous est envoyé par courriel. Réponse sous 2 à 5 jours ouvrables.
      </Lead>
      <div className="mt-10 flex flex-wrap gap-3">
        <CTA href="/">Retour à l’accueil</CTA>
        <CTA href="/approche" variant="secondary">En attendant, notre approche</CTA>
      </div>
    </Section>
  );
}
