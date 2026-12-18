function normalize(value) {
  return String(value ?? "").trim().toLocaleLowerCase();
}

function getBrand(product) {
  return product.meta?.brand || product.brandOrVendor;
}

function getColorValues(product) {
  return String(product.meta?.color ?? "")
    .split(/[,/]/)
    .map((color) => normalize(color))
    .filter(Boolean);
}

function getSizeValues(product) {
  const sizes = product.meta?.availableSizes;
  return (Array.isArray(sizes) ? sizes : String(sizes ?? "").split(","))
    .map((size) => String(size).trim())
    .filter(Boolean);
}

function matchesSearch(product, query, categoryNames) {
  if (!query) return true;

  const searchableValues = [
    product.name,
    product.brandOrVendor,
    product.meta?.brand,
    product.categorySlug?.replaceAll("-", " "),
    categoryNames[product.categorySlug],
    product.meta?.unit,
    ...product.variants.map((variant) => variant.label),
  ];

  return searchableValues.some((value) => normalize(value).includes(query));
}

export function filterProducts(products, filters, categoryNames = {}) {
  const query = normalize(filters.query);
  const brand = normalize(filters.brand);
  const dietary = normalize(filters.dietary);
  const pack = normalize(filters.pack);
  const color = normalize(filters.color);
  const size = normalize(filters.size);
  const minPrice = filters.minPrice === "" || filters.minPrice == null
    ? null
    : Number(filters.minPrice);
  const maxPrice = filters.maxPrice === "" || filters.maxPrice == null
    ? null
    : Number(filters.maxPrice);

  const filtered = products.filter((product) => {
    if (!matchesSearch(product, query, categoryNames)) return false;
    if (filters.category && product.categorySlug !== filters.category) return false;
    if (brand && normalize(getBrand(product)) !== brand) return false;
    if (dietary && normalize(product.meta?.dietaryType) !== dietary) return false;
    if (pack && !product.variants.some((variant) => normalize(variant.label) === pack)) return false;
    if (
      color &&
      !getColorValues(product).some((value) => value === color) &&
      !product.variants.some((variant) => normalize(variant.label).includes(color))
    ) {
      return false;
    }

    if (size) {
      const availableSizes = getSizeValues(product).map(normalize);
      const variantHasSize = product.variants.some((variant) =>
        normalize(variant.label).split(/[·/]/).some((part) => part.trim() === size),
      );
      if (!availableSizes.includes(size) && !variantHasSize) return false;
    }

    if (Number.isFinite(minPrice) && product.price < minPrice) return false;
    if (Number.isFinite(maxPrice) && product.price > maxPrice) return false;
    return true;
  });

  if (filters.sort === "price_asc") {
    filtered.sort((left, right) => left.price - right.price || left.id.localeCompare(right.id));
  } else if (filters.sort === "price_desc") {
    filtered.sort((left, right) => right.price - left.price || left.id.localeCompare(right.id));
  }

  return filtered;
}

export function getProductBrand(product) {
  return getBrand(product);
}

export function getProductSizes(product) {
  return getSizeValues(product);
}