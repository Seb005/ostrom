# Ostrom

Site web de la **coopérative de solidarité Ostrom** — accompagnement des OBNL communautaires du Québec dans leurs transitions.

## Stack

- Next.js 16 (App Router) · TypeScript · Tailwind CSS v4
- MDX prêt à l'emploi pour le contenu éditorial futur
- Formulaires via Netlify Forms (aucun backend)
- Hébergement Netlify avec `@netlify/plugin-nextjs`
- Domaine cible : `ostrom.quebec`

## Développement local

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Déploiement

Déploiement automatique via Netlify sur push `main`. Les formulaires sont déclarés dans `public/__forms.html` pour que Netlify les détecte au build.

## Structure

```
app/
├── page.tsx              Accueil
├── services/             4 services (coaching, ca, interim, supervision)
├── approche/             Théorie du changement + 8 principes d'Ostrom
├── cooperative/          Pourquoi une coop de solidarité + feuille de route
├── partenaires/          Recrutement experts + formulaire candidature
├── contact/              Formulaire général
└── merci/                Page de remerciement post-soumission
components/               Nav, Footer, primitives typo, cartes, formulaires
```

## Contact

Sébastien Bélisle · sbelisle@cjeao.qc.ca · Abitibi‑Témiscamingue, Québec
