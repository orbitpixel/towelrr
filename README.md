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

## Cloudflare Workers

Connect orbitpixel/towelrr; production branch main; repository root. Use `npx wrangler deploy` for production and `npx wrangler preview` for non-production branches. Wrangler runs `npm run build` via its custom build configuration; leave the dashboard build command empty to avoid duplicate builds. Static assets are served from dist with SPA fallback configured in wrangler.jsonc. Do not add a Pages-style catch-all _redirects rule. Set NODE_VERSION to 22.

## Scope

Home, collection preview and about routes. Reusable typed hero and collection components, responsive layout and conceptual product illustrations. Storyblok integration and commerce are deferred. Never expose management API keys in VITE_ variables. No checkout or real inventory exists yet. Build, lint and deployment must be verified before production approval.
