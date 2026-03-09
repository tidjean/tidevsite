# tidsite

Site portfolio React + TypeScript (Vite), avec formulaire de contact compatible Node/Express ou Cloudflare Pages Functions.

Versions relevees le 7 mars 2026 :

- React `19.2.4`
- React DOM `19.2.4`
- TypeScript `5.9.3`
- Vite `7.3.1`
- Bootstrap `5.3.8`

## Prerequis

- Node.js LTS recent
- npm recent

## Installation

```bash
npm install
```

## Lancement en developpement

```bash
npm run dev
```

Le frontend demarre sur `http://localhost:3000` et l'API contact sur `http://localhost:8787`.

## Formulaire contact (Gmail)

1. Active la validation a 2 facteurs sur Google.
2. Genere un `App Password` Gmail.
3. Cree un fichier `.env` a la racine:

```bash
cp .env.example .env
```

4. Renseigne les valeurs:
- `SMTP_USER=tidjean@proton.me`
- `SMTP_PASS_APP=<app_password_google>`
- `CONTACT_TO=tidjean@proton.me`

## Build de production

```bash
npm run build
```

Les fichiers compiles sont generes dans `dist/`.

## Deploiement Cloudflare Pages (sans serveur Node)

Le frontend peut rester en statique, et l'API contact est geree par `functions/api/contact.ts`.

1. Sur Cloudflare Pages, configure ces variables d'environnement:
- `RESEND_API_KEY`
- `CONTACT_TO`
- `CONTACT_FROM` (optionnel)
2. Deploie normalement le projet (build command: `npm run build`, output dir: `dist`).
3. Le frontend continue d'appeler `POST /api/contact`.

Notes:
- `server/index.js` n'est pas utilise sur Pages.
- Avec Resend, utilise un domaine expediteur verifie pour la production.

## Verification TypeScript

```bash
npm run typecheck
```

## Structure

```text
.
|- public/
|  |- code-bg-mobile.svg
|  |- code-bg.svg
|  |- favicon.svg
|  |- legal.html
|  |- privacy.html
|  |- robots.txt
|  `- sitemap.xml
|- server/
|  `- index.js
|- src/
|  |- assets/
|  |  |- me.png
|  |  `- me.webp
|  |- App.tsx
|  |- ErrorBoundary.tsx
|  |- assets.d.ts
|  |- index.tsx
|  `- styles.css
|- package.json
|- bitbucket-pipelines.yml
|- tsconfig.json
`- vite.config.ts
```

## Notes

- Anti-spam du formulaire: honeypot + time-trap + rate limiting.
- Ne jamais commiter le fichier `.env`.
