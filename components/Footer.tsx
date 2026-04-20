import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line/60 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span aria-hidden className="h-7 w-7 rounded-full bg-forest text-paper font-serif text-lg flex items-center justify-center">
              O
            </span>
            <span className="font-serif text-lg">Ostrom</span>
          </div>
          <p className="text-ink/70 max-w-xs">
            Coopérative de solidarité en développement — Abitibi‑Témiscamingue, Québec.
          </p>
        </div>
        <div>
          <h3 className="font-serif text-base mb-3">Naviguer</h3>
          <ul className="space-y-2 text-ink/75">
            <li><Link href="/services" className="hover:text-forest">Services</Link></li>
            <li><Link href="/approche" className="hover:text-forest">Approche</Link></li>
            <li><Link href="/cooperative" className="hover:text-forest">Coopérative</Link></li>
            <li><Link href="/partenaires" className="hover:text-forest">Devenir partenaire</Link></li>
            <li><Link href="/contact" className="hover:text-forest">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-serif text-base mb-3">Rejoindre</h3>
          <p className="text-ink/75 mb-1">Sébastien Bélisle</p>
          <a href="mailto:sbelisle@cjeao.qc.ca" className="text-forest hover:text-ocre">
            sbelisle@cjeao.qc.ca
          </a>
        </div>
      </div>
      <div className="border-t border-line/60">
        <div className="max-w-6xl mx-auto px-6 py-5 text-xs text-ink/60 flex flex-wrap gap-3 justify-between">
          <span>© {new Date().getFullYear()} Ostrom — Coopérative de solidarité (en développement)</span>
          <span>Nommée en hommage à Elinor Ostrom (1933‑2012)</span>
        </div>
      </div>
    </footer>
  );
}
