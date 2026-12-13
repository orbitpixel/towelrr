# towelrr

Phase 1: React + TypeScript + Vite + Tailwind CSS storefront foundation.

## Local development

Use Node.js 22.12+.

```sh
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

Run npm run format to format source files. Commit the generated package-lock.json after the first verified install.

## Cloudflare Pages

Connect orbitpixel/towelrr; production branch main; framework Vite; build command npm run build; output directory dist; root directory repository root. Set NODE_VERSION to 22. The public/_redirects file supports client-side routes. The proposed towelrr.pages.dev hostname is subject to availability.

## Scope

Home, collection preview and about routes. Reusable typed hero and collection components, responsive layout and conceptual product illustrations. Storyblok integration and commerce are deferred. Never expose management API keys in VITE_ variables. No checkout or real inventory exists yet. Build, lint and deployment must be verified before production approval.
