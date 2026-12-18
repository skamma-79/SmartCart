import ProductCard from "./ProductCard";

function ProductGrid({ products, service, columns = "auto", moveToCart = false }) {
  return (
    <div className={`product-grid grid-${columns}`}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          service={service}
          moveToCart={moveToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;