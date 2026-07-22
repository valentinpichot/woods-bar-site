# Woods Bar — site vitrine

Vue 3 (Composition API, `<script setup>`) · Vite + TypeScript · Tailwind v4 · shadcn-vue · GSAP 3 + ScrollTrigger + Lenis.

## Développement

```bash
npm install
npm run dev
```

## Build & vérification

```bash
npm run build
npm run preview
npx eslint .
npx vue-tsc --noEmit
```

## Variables d'environnement

`VITE_WEB3FORMS_KEY` — clé [Web3Forms](https://web3forms.com) pour l'envoi du formulaire de contact. Optionnelle : sans elle, le formulaire fonctionne en mode démo (simulation de succès, aucun email envoyé réellement).
