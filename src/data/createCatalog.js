import productPhotos from "./productPhotos.js";

function getSampleDeliveryMinutes(id) {
  let hash = 2166136261;
  for (const character of id) {
    hash = Math.imul(hash ^ character.charCodeAt(0), 16777619) >>> 0;
  }
  return (hash % 30) + 1;
}

function createDescription(service, categorySlug, name, brandOrVendor, meta) {
  if (meta.sourceName === "Open Food Facts") {
    return `Open Food Facts identifies this packaged product as ${name} by ${brandOrVendor}, ${meta.unit}. SmartCart price and availability are illustrative.`;
  }

  const details = [
    meta.unit && `Portion or size: ${meta.unit}`,
    meta.productType && `Product type: ${meta.productType}`,
    meta.dietaryType && `Dietary listing: ${meta.dietaryType}`,
    meta.material && `Material: ${meta.material}`,
    meta.ingredients && `Listed ingredients: ${meta.ingredients}`,
    meta.color && `Color options: ${meta.color}`,
    meta.availableSizes && `Available sizes: ${meta.availableSizes}`,
    meta.specs?.length && `Listed features: ${meta.specs.join(", ")}`,
    meta.skinType && `Skin type: ${meta.skinType}`,
    meta.hairType && `Hair type: ${meta.hairType}`,
  ].filter(Boolean);

  const listingType = service === "food" ? "menu sample" : "catalog sample";
  const attributes = details.length ? ` ${details.join(". ")}.` : "";
  return `${name} is a ${listingType} in ${categorySlug.replaceAll("-", " ")} from ${brandOrVendor}.${attributes} Seller claims, price, and availability have not been independently verified.`;
}

function createCatalog(service, products) {
  return products.map(
    ([
      id,
      categorySlug,
      name,
      brandOrVendor,
      price,
      mrp,
      rating,
      reviewCount,
      inStock,
      deliveryEta,
      emoji,
      tone,
      meta,
      variants,
    ]) => {
      const image = productPhotos[id] ?? null;
      return {
        id,
        service,
        categorySlug,
        name,
        brandOrVendor: meta.brand || brandOrVendor,
        image,
        price,
        mrp: mrp ?? price,
        rating: rating ?? null,
        reviewCount: reviewCount ?? null,
        inStock: inStock !== false,
        deliveryEta,
        emoji,
        tone,
        variants: variants.map((variant) => ({ ...variant, mrp: variant.mrp ?? variant.price })),
        meta: {
          ...meta,
          catalogStatus: meta.sourceName === "Open Food Facts" ? "identity-verified" : "sample",
          availabilityStatus: "unverified",
          priceStatus: "sample",
          imageKind: image ? "product" : "missing",
          sampleDeliveryMinutes: service === "food" ? getSampleDeliveryMinutes(id) : null,
          description: createDescription(service, categorySlug, name, meta.brand || brandOrVendor, meta),
        },
      };
    },
  );
}

export default createCatalog;
