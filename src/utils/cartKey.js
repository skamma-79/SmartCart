export function createCartItemKey(productId, selectedVariantId) {
  if (
    typeof productId !== "string" ||
    !productId.trim() ||
    typeof selectedVariantId !== "string" ||
    !selectedVariantId.trim()
  ) {
    throw new TypeError("Product and selected variant IDs are required for a cart key.");
  }

  return `${productId}__${selectedVariantId}`;
}