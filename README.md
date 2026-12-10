# Paediatric Endocrine Formulary: proof of concept

A Vue 3 (Composition API) and Vite prototype of a specialist paediatric endocrine drug formulary, styled to follow the NHS design system.

> **Demonstration content only.** The monographs are not clinically validated and must not be used for patient care.

> **Before changing anything, read [DEVELOPMENT_RULES.md](DEVELOPMENT_RULES.md).** All clinical content is static: no dose calculators or patient-specific tools.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## What's included

| Area | Where |
| --- | --- |
| Home, A to Z, categories, search | `src/views/` |
| Monograph page (alerts, key points, dose tables, monitoring, counselling, contents) | `src/views/MonographView.vue` |
| Example monographs: somatropin, testosterone, hydrocortisone | `src/data/monographs/` |
| Draft (stub) entries to fill out the A to Z | `src/data/index.js` |
| NHS-style CSS (colours, type scale, components) | `src/styles/nhs.css` |
| Placeholder sign in and CMS (dashboard and edit form) | `src/views/LoginView.vue`, `src/views/admin/` |

## Moving to an API

All data goes through `src/services/formularyService.js`. Each function is already `async`, so swapping the static imports for `fetch` calls needs no component changes. The monograph objects in `src/data/monographs/` act as the draft API schema.

## Moving to a real CMS login

`src/composables/useAuth.js` is a stub that accepts any email address and password and stores a fake session in `sessionStorage`. Replace it with the real identity provider. The router guard (`meta.requiresAuth` in `src/router/index.js`) already protects the `/admin` routes.

## Notes

- The header uses a placeholder "PEF" mark rather than the NHS logo. Use of the NHS identity must follow NHS England brand guidelines.
- The styles are hand-written to mirror the NHS design system. For production, consider the official [`nhsuk-frontend`](https://github.com/nhsuk/nhsuk-frontend) package.
- If you deploy to static hosting, set up an SPA fallback to `index.html` (the router uses HTML5 history mode).
