const rows = [
  { service: "Coaching (parcours)", low: "2 500 $", high: "5 000 $", note: "6 à 12 rencontres" },
  { service: "CA — Diagnostic éclair", low: "5 000 $", high: "8 000 $", note: "2 à 4 semaines" },
  { service: "CA — Mandat standard", low: "15 000 $", high: "25 000 $", note: "3 mois" },
  { service: "CA — Restructuration", low: "30 000 $", high: "50 000 $", note: "6 mois" },
  { service: "Intérim DG (par mois)", low: "12 000 $", high: "20 000 $", note: "Selon taille OBNL" },
  { service: "Supervision individuelle", low: "3 500 $/an", high: "5 000 $/an", note: "8 à 10 rencontres" },
  { service: "Supervision de groupe", low: "4 500 $/an", high: "6 500 $/an", note: "5 à 7 DG" },
];

export function PricingTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line/70 bg-paper">
      <table className="w-full text-left text-sm">
        <thead className="bg-line/30">
          <tr className="text-ink/60 uppercase tracking-wider text-xs">
            <th className="px-5 py-4 font-medium">Service</th>
            <th className="px-5 py-4 font-medium">Fourchette basse</th>
            <th className="px-5 py-4 font-medium">Fourchette haute</th>
            <th className="px-5 py-4 font-medium">Note</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={r.service}
              className={i % 2 === 0 ? "bg-paper" : "bg-line/10"}
            >
              <td className="px-5 py-4 font-medium text-ink">{r.service}</td>
              <td className="px-5 py-4 text-ink/80">{r.low}</td>
              <td className="px-5 py-4 text-ink/80">{r.high}</td>
              <td className="px-5 py-4 text-ink/60 text-xs">{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
