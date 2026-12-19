import { useState } from "react";
import ProductCard from "./ProductCard";

function ProductGrid({ products, service, columns = "auto", moveToCart = false }) {
  const paginationKey = `${service}:${products.map((product) => product.id).join("|")}`;
  const [pagination, setPagination] = useState({ key: paginationKey, count: 16 });
  const visibleCount = pagination.key === paginationKey ? pagination.count : 16;

  const visibleProducts = products.slice(0, visibleCount);

  return (
    <>
      <div className={`product-grid grid-${columns}`}>
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            service={service}
            moveToCart={moveToCart}
          />
        ))}
      </div>
      {visibleCount < products.length && (
        <button
          className="button button-outline load-more-button"
          type="button"
          onClick={() => setPagination((current) => ({
            key: paginationKey,
            count: (current.key === paginationKey ? current.count : 16) + 16,
          }))}
        >
          Load more ({products.length - visibleCount})
        </button>
      )}
    </>
  );
}

export default ProductGrid;