const sujets = [
  "Demande de mandat (coaching)",
  "Demande de mandat (CA)",
  "Demande de mandat (intérim DG)",
  "Demande de mandat (supervision)",
  "Question générale",
  "Partenariat institutionnel",
  "Média / presse",
];

export function ContactForm() {
  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      action="/merci"
      className="space-y-6"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>Ne pas remplir : <input name="bot-field" /></label>
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        <label className="block">
          <span className="block text-sm text-ink/80 mb-2">Nom <span className="text-ocre">*</span></span>
          <input
            name="nom"
            required
            className="w-full rounded-lg border border-line/80 bg-paper px-4 py-3 text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
          />
        </label>
        <label className="block">
          <span className="block text-sm text-ink/80 mb-2">Courriel <span className="text-ocre">*</span></span>
          <input
            type="email"
            name="courriel"
            required
            className="w-full rounded-lg border border-line/80 bg-paper px-4 py-3 text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
          />
        </label>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <label className="block">
          <span className="block text-sm text-ink/80 mb-2">Organisme</span>
          <input
            name="organisme"
            className="w-full rounded-lg border border-line/80 bg-paper px-4 py-3 text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
          />
        </label>
        <label className="block">
          <span className="block text-sm text-ink/80 mb-2">Sujet</span>
          <select
            name="sujet"
            defaultValue=""
            className="w-full rounded-lg border border-line/80 bg-paper px-4 py-3 text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
          >
            <option value="" disabled>Choisir…</option>
            {sujets.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="block text-sm text-ink/80 mb-2">Message <span className="text-ocre">*</span></span>
        <textarea
          name="message"
          rows={6}
          required
          className="w-full rounded-lg border border-line/80 bg-paper px-4 py-3 text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-forest text-paper px-6 py-3 text-sm font-medium hover:bg-ink transition-colors"
      >
        Envoyer <span aria-hidden>→</span>
      </button>
    </form>
  );
}
