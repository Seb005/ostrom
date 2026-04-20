"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const regions = [
  "Abitibi‑Témiscamingue",
  "Bas‑Saint‑Laurent",
  "Capitale‑Nationale",
  "Centre‑du‑Québec",
  "Chaudière‑Appalaches",
  "Côte‑Nord",
  "Estrie",
  "Gaspésie–Îles‑de‑la‑Madeleine",
  "Lanaudière",
  "Laurentides",
  "Laval",
  "Mauricie",
  "Montérégie",
  "Montréal",
  "Nord‑du‑Québec",
  "Outaouais",
  "Saguenay–Lac‑Saint‑Jean",
];

const expertises = [
  "Direction générale d'OBNL",
  "Gouvernance de CA",
  "Relations avec les bailleurs",
  "Gestion financière communautaire",
  "Gestion de ressources humaines",
  "Planification stratégique",
  "Médiation / résolution de conflits",
  "Fusion / restructuration",
];

export function CandidatureForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(false);

    const form = e.currentTarget;
    // FormData handles multiple checkboxes with same name correctly
    const formData = new FormData(form);
    const params = new URLSearchParams();
    formData.forEach((value, key) => {
      params.append(key, value.toString());
    });

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });
      if (res.ok) {
        router.push("/merci");
      } else {
        setError(true);
        setSubmitting(false);
      }
    } catch {
      setError(true);
      setSubmitting(false);
    }
  }

  return (
    <form
      name="candidature-partenaire"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <input type="hidden" name="form-name" value="candidature-partenaire" />
      <p className="hidden">
        <label>Ne pas remplir : <input name="bot-field" /></label>
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Nom complet" name="nom" required />
        <Field label="Courriel" name="courriel" type="email" required />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Téléphone" name="telephone" type="tel" />
        <Field label="LinkedIn ou site web" name="lien" type="url" placeholder="https://…" />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <SelectField label="Région" name="region" options={regions} required />
        <Field
          label="Années d'expérience en OBNL"
          name="experience"
          type="number"
          min={0}
          max={60}
          placeholder="10"
          required
        />
      </div>

      <fieldset>
        <legend className="block text-sm text-ink/80 mb-3">
          Domaines d&apos;expertise <span className="text-ocre">*</span>
        </legend>
        <div className="grid sm:grid-cols-2 gap-2">
          {expertises.map((e) => (
            <label key={e} className="flex items-start gap-2 text-sm text-ink/85">
              <input type="checkbox" name="expertises" value={e} className="mt-1 accent-forest" />
              <span>{e}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Textarea
        label="Motivation — pourquoi Ostrom ?"
        name="motivation"
        rows={5}
        required
        placeholder="Parlez‑nous de votre parcours et de ce qui vous attire dans le modèle coopératif."
      />

      {error && (
        <p className="text-sm text-red-600">
          Une erreur est survenue. Veuillez réessayer ou écrire directement à{" "}
          <a href="mailto:sbelisle@cjeao.qc.ca" className="underline">sbelisle@cjeao.qc.ca</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-full bg-forest text-paper px-6 py-3 text-sm font-medium hover:bg-ink transition-colors disabled:opacity-60"
      >
        {submitting ? "Envoi en cours…" : <>Envoyer ma candidature <span aria-hidden>→</span></>}
      </button>
      <p className="text-xs text-ink/55">
        Vos informations sont confidentielles. Nous vous répondons dans les 5 jours ouvrables.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  min,
  max,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  min?: number;
  max?: number;
}) {
  return (
    <label className="block">
      <span className="block text-sm text-ink/80 mb-2">
        {label} {required && <span className="text-ocre">*</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        min={min}
        max={max}
        className="w-full rounded-lg border border-line/80 bg-paper px-4 py-3 text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20 transition"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  required = false,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-sm text-ink/80 mb-2">
        {label} {required && <span className="text-ocre">*</span>}
      </span>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="w-full rounded-lg border border-line/80 bg-paper px-4 py-3 text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20 transition"
      >
        <option value="" disabled>Choisir…</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function Textarea({
  label,
  name,
  rows = 4,
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  rows?: number;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm text-ink/80 mb-2">
        {label} {required && <span className="text-ocre">*</span>}
      </span>
      <textarea
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-line/80 bg-paper px-4 py-3 text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20 transition"
      />
    </label>
  );
}
