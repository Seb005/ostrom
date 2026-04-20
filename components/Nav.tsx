import Link from "next/link";

const links = [
  { href: "/services", label: "Services" },
  { href: "/approche", label: "Approche" },
  { href: "/cooperative", label: "Coopérative" },
  { href: "/partenaires", label: "Devenir partenaire" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="border-b border-line/60 bg-paper/80 backdrop-blur sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2 group">
          <span aria-hidden className="h-8 w-8 rounded-full bg-forest text-paper font-serif text-xl flex items-center justify-center">
            O
          </span>
          <span className="font-serif text-xl tracking-tight text-ink group-hover:text-forest transition-colors">
            Ostrom
          </span>
        </Link>
        <ul className="hidden md:flex items-center gap-7 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-ink/75 hover:text-forest transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/partenaires"
          className="md:hidden text-sm rounded-full border border-forest/30 bg-forest text-paper px-4 py-2"
        >
          Partenaire
        </Link>
      </nav>
    </header>
  );
}
