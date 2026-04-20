import Link from "next/link";

export function ServiceCard({
  number,
  title,
  summary,
  price,
  href,
}: {
  number: string;
  title: string;
  summary: string;
  price: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl border border-line/70 bg-paper p-7 hover:border-forest/60 hover:shadow-sm transition-all"
    >
      <div className="flex items-baseline justify-between mb-4">
        <span className="font-serif text-sm text-ocre tracking-wider">{number}</span>
        <span className="text-xs text-ink/50">{price}</span>
      </div>
      <h3 className="font-serif text-xl md:text-2xl text-ink mb-3 group-hover:text-forest transition-colors">
        {title}
      </h3>
      <p className="text-ink/75 text-sm leading-relaxed">{summary}</p>
      <span className="inline-block mt-5 text-sm text-forest group-hover:text-ocre transition-colors">
        En savoir plus →
      </span>
    </Link>
  );
}
