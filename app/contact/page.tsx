import type { Metadata } from "next";
import { Section, Eyebrow, H1, Lead } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Écrivez à Ostrom pour une demande de mandat, une collaboration institutionnelle ou une question générale.",
};

export default function ContactPage() {
  return (
    <>
      <Section>
        <Eyebrow>Contact</Eyebrow>
        <H1 className="max-w-3xl">Parlons de votre organisme.</H1>
        <Lead className="mt-8 max-w-2xl">
          Chaque intervention démarre par un échange gratuit de 30 minutes
          pour cerner le besoin. Écrivez‑nous — nous répondons dans les 2 jours ouvrables.
        </Lead>
      </Section>

      <Section className="!pt-0">
        <div className="grid md:grid-cols-[1.5fr_1fr] gap-12">
          <ContactForm />
          <aside className="space-y-8">
            <div>
              <h2 className="font-serif text-xl text-ink mb-2">Contact direct</h2>
              <p className="text-ink/80">Sébastien Bélisle</p>
              <a href="mailto:sbelisle@cjeao.qc.ca" className="text-forest hover:text-ocre">
                sbelisle@cjeao.qc.ca
              </a>
            </div>
            <div>
              <h2 className="font-serif text-xl text-ink mb-2">Territoire</h2>
              <p className="text-ink/80">
                Basé en Abitibi‑Témiscamingue.<br />
                Mandats partout au Québec — en personne ou en visioconférence.
              </p>
            </div>
            <div className="rounded-xl bg-line/30 p-5 text-sm text-ink/75">
              Vous cherchez à joindre Ostrom comme expert‑partenaire ?{" "}
              <a href="/partenaires" className="text-forest hover:text-ocre underline underline-offset-4">
                Formulaire dédié
              </a>.
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
