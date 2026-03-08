# tidsite

Reproduction du site `www.tidev-limited.org` avec `webpack`, `React` et `TypeScript`.

Versions relevees le 7 mars 2026 :

- React `19.2.4`
- React DOM `19.2.4`
- TypeScript `5.9.3`
- webpack `5.105.4`
- webpack CLI `6.0.1`
- webpack Dev Server `5.2.3`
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

Le serveur demarre sur `http://localhost:3000`.

## Build de production

```bash
npm run build
```

Les fichiers compiles sont generes dans `dist/`.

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
|  `- index.html
|- src/
|  |- assets/
|  |  |- me.png
|  |  `- me.webp
|  |- App.tsx
|  |- assets.d.ts
|  |- index.tsx
|  `- styles.css
|- package.json
|- tsconfig.json
`- webpack.config.ts
```

## Notes

- Le site a ete reconstruit a partir des assets et des sources publies par `www.tidev-limited.org`.
- `npm install`, `npm run dev`, `npm run build` et `npm run typecheck` n'ont pas pu etre executes ici, car `node` et `npm` ne sont pas installes dans cet environnement.
