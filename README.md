# SmartCart

SmartCart is a responsive, frontend-only shopping prototype with independent Food, Quick Commerce, and Lifestyle storefronts. Catalog data is local, and checkout creates demo orders only; there is no backend or payment processing.

## Catalog and image provenance

- The Nutella listing is a local snapshot of Open Food Facts product `3017620422003` (name, brand, and pack size). Its product image is credited to Open Food Facts and distributed under CC BY-SA 3.0; the source database is under ODbL. SmartCart does not call Open Food Facts at runtime.
- Other names, options, prices, delivery estimates, and cart availability are illustrative sample data, not verified offers or live inventory. Ratings and review counts are intentionally omitted.
- Locally stored Unsplash images are genuine photographs used as clearly marked representative/category imagery, not claims about the exact product or seller. They are used under the standard [Unsplash License](https://unsplash.com/license); missing exact imagery uses a neutral CSS fallback.
- Open Food Facts search is not used for live suggestions because its documented search limit is 10 requests/minute and its contributed data is not guaranteed accurate. eBay Browse was not integrated: its OAuth app credentials require a secure server-side proxy, and this project has no backend.

## Local development

```sh
npm install
npm run dev
```

Run the available quality checks and create a production build with:

```sh
npm run lint
npm run build
```

## Deploy to Vercel

Import the repository into Vercel and use the Vite defaults:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

The root `vercel.json` rewrites application routes to `/index.html` so nested React Router routes work on direct visits and refresh. No environment variables or secrets are required. Do not treat demo checkout as a real order or payment.
