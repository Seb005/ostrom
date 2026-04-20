import Link from "next/link";
import type { ReactNode } from "react";
import { Section, Eyebrow, H1, Lead } from "@/components/Section";
import { CTA } from "@/components/CTA";

export function ServiceLayout({
  number,
  title,
  tagline,
  price,
  children,
}: {
  number: string;
  title: string;
  tagline: string;
  price: string;
  children: ReactNode;
}) {
  return (
    <>
      <Section>
        <Link href="/services" className="text-sm text-ink/60 hover:text-forest">
          ← Tous les services
        </Link>
        <div className="mt-6 flex items-baseline gap-4">
          <span className="font-serif text-ocre tracking-widest text-sm">{number}</span>
          <Eyebrow>{price}</Eyebrow>
        </div>
        <H1 className="mt-2 max-w-4xl">{title}</H1>
        <Lead className="mt-6 max-w-3xl">{tagline}</Lead>
      </Section>
      <Section className="!pt-0">
        <div className="max-w-3xl space-y-8 text-ink/85 leading-relaxed">
          {children}
        </div>
      </Section>
      <Section>
        <div className="rounded-2xl border border-line/70 p-8 md:p-10 max-w-3xl">
          <h2 className="font-serif text-2xl font-medium mb-3">Intéressé ?</h2>
          <p className="text-ink/75 mb-6">
            Un échange gratuit de 30 minutes pour cerner votre besoin.
          </p>
          <CTA href="/contact">Nous écrire</CTA>
        </div>
      </Section>
    </>
  );
}
