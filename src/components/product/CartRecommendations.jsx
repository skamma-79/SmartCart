import ProductCard from "./ProductCard";

function CartRecommendations({ service, store, items }) {
  const cartProductIds = new Set(items.map((item) => item.id));
  const preferredCategory = items[0]?.categorySlug;
  const products = store.products
    .filter((product) => product.inStock && !cartProductIds.has(product.id))
    .sort((left, right) => Number(right.categorySlug === preferredCategory) - Number(left.categorySlug === preferredCategory))
    .slice(0, 8);

  if (products.length === 0) return null;

  return (
    <section className="cart-recommendations" aria-label="More products from this storefront">
      <div className="section-heading">
        <div>
          <span className="eyebrow">A little more to love</span>
          <h2>Forgot something?</h2>
          <p>Sample picks from this storefront, ready to add.</p>
        </div>
        <span className="cart-carousel-hint" aria-hidden="true">Swipe to explore →</span>
      </div>
      <div className="cart-recommendation-track">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} service={service} />
        ))}
      </div>
    </section>
  );
}

export default CartRecommendations;
