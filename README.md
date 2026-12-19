# SmartCart

SmartCart is a responsive, frontend-only shopping prototype with independent Food, Quick Commerce, and Lifestyle storefronts. Catalog data is local, and checkout creates demo orders only; there is no backend or payment processing.

## Catalog and image provenance

- The Nutella listing is a local snapshot of Open Food Facts product `3017620422003` (name, brand, and pack size). Its product image is credited to Open Food Facts and distributed under CC BY-SA 3.0; the source database is under ODbL. The official v3 endpoint was tested and returned the expected product and image fields. SmartCart does not call Open Food Facts at runtime.
- All other product names, brand/vendor details, options, descriptions, prices, delivery estimates, ratings, review counts, and cart availability are illustrative sample data, not verified offers or live inventory. Generated product photos are illustrative catalog images, not proof of a seller's exact item or packaging.
- Food product cards show a stable sample ETA between 1 and 30 minutes; this is demo display data, not live delivery timing.
- Product imagery is mapped by product ID in `src/data/productPhotos.js`; there are no category-level or unrelated-photo fallbacks. Images without a valid mapping are listed in `src/data/missingProductImages.json`, along with an image-creation brief.
- Food imagery includes generated dish photos and selected files from the supplied `Food window products` folder. Quick Commerce and Lifestyle listings use individual generated product photos, apart from the credited Nutella image. The supplied source-image licenses have not been independently verified.
- Landing-page photos are illustrative Unsplash photographs, not product-specific. They are used under the standard [Unsplash License](https://unsplash.com/license).
- Open Food Facts documents 15 read-product requests/minute and 10 search requests/minute; its volunteer-contributed data is not guaranteed accurate. Product-image reuse follows its CC BY-SA terms and is attributed in the footer.
- TheMealDB's public test API key returned HTTP 200, but exact-name searches for the tested SmartCart dishes did not return matching records (a brownie query returned a different recipe). Its test key is for development/education, with production access requiring supporter access; its image/recipe attribution guidance applies. No TheMealDB image was assigned to a mismatched dish, and no API is integrated at runtime.
- No lifestyle product API is integrated. eBay Browse was not integrated because its OAuth app credentials require a secure server-side proxy, and this project has no backend.

Run `npm run catalog:validate` to check catalog completeness, product IDs, image mapping, local image files and formats, remote image URLs, and duplicate image assignments. The validation report prints product-specific missing image entries; `npm run catalog:manifest` regenerates `src/data/missingProductImages.json`.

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
