import productPhotos from "./productPhotos.js";

const retainedMetaFields = new Set([
  "unit",
  "dietaryType",
  "prepEta",
  "productType",
  "availableSizes",
  "sourceName",
  "sourceUrl",
  "barcode",
]);

function createCatalog(service, products) {
  return products.map(
    ([
      id,
      categorySlug,
      name,
      brandOrVendor,
      price,
      ,
      ,
      ,
      ,
      deliveryEta,
      ,
      ,
      meta,
      variants,
    ]) => ({
      id,
      service,
      categorySlug,
      name,
      brandOrVendor: meta.sourceName === "Open Food Facts"
        ? brandOrVendor
        : service === "food" ? "Restaurant menu sample" : "Brand not specified",
      image: productPhotos[id] ?? null,
      price,
      mrp: price,
      rating: null,
      reviewCount: null,
      inStock: true,
      deliveryEta,
      variants: variants.map((variant) => ({ ...variant, mrp: variant.price })),
      meta: {
        ...Object.fromEntries(
          Object.entries(meta).filter(([key]) => retainedMetaFields.has(key)),
        ),
        catalogStatus: meta.sourceName === "Open Food Facts" ? "identity-verified" : "sample",
        availabilityStatus: "unverified",
        priceStatus: "sample",
        imageKind: productPhotos[id]
          ? meta.sourceName === "Open Food Facts" ? "product" : "representative"
          : "placeholder",
        description: meta.sourceName === "Open Food Facts"
          ? "Open Food Facts lists this product as 400 g e. SmartCart pricing and availability are illustrative only."
          : "Illustrative demo listing. Seller, detailed specifications, price, and availability are not verified.",
      },
    }),
  );
}

export default createCatalog;
