import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { getProductBrand, getProductSizes } from "../../utils/filterProducts.js";

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((left, right) =>
    left.localeCompare(right),
  );
}

function ProductFilters({ service, store, showCategory = false }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const products = store.products;
  const brands = useMemo(
    () => uniqueSorted(products.map(getProductBrand)),
    [products],
  );
  const packSizes = useMemo(
    () => uniqueSorted(products.flatMap((product) => product.variants.map((variant) => variant.label))),
    [products],
  );
  const colors = useMemo(
    () => uniqueSorted(products.flatMap((product) =>
      String(product.meta?.color ?? "").split(/[,/]/).map((color) => color.trim()),
    )),
    [products],
  );
  const sizes = useMemo(
    () => uniqueSorted(products.flatMap(getProductSizes)),
    [products],
  );

  function updateParam(name, value) {
    const next = new URLSearchParams(searchParams);
    if (!value || (name === "sort" && value === "featured")) next.delete(name);
    else next.set(name, value);
    setSearchParams(next);
  }

  function clearFilters() {
    const next = new URLSearchParams();
    const query = searchParams.get("q");
    if (query) next.set("q", query);
    setSearchParams(next);
  }

  const hasFilters = ["category", "brand", "sort", "minPrice", "maxPrice", "dietary", "pack", "color", "size"]
    .some((key) => searchParams.has(key));

  return (
    <section className="product-filters" aria-label="Filter and sort products">
      <div className="filter-fields">
        {showCategory && (
          <label>
            Category
            <select
              aria-label="Filter by category"
              value={searchParams.get("category") ?? ""}
              onChange={(event) => updateParam("category", event.target.value)}
            >
              <option value="">All categories</option>
              {store.categories.map((category) => (
                <option value={category.slug} key={category.slug}>{category.name}</option>
              ))}
            </select>
          </label>
        )}
        <label>
          Sort by
          <select
            aria-label="Sort products"
            value={searchParams.get("sort") ?? "featured"}
            onChange={(event) => updateParam("sort", event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
          </select>
        </label>
        <label>
          Brand
          <select
            aria-label="Filter by brand"
            value={searchParams.get("brand") ?? ""}
            onChange={(event) => updateParam("brand", event.target.value)}
          >
            <option value="">All brands</option>
            {brands.map((brand) => <option value={brand} key={brand}>{brand}</option>)}
          </select>
        </label>
        {service === "food" && (
          <label>
            Dietary
            <select
              aria-label="Filter by dietary type"
              value={searchParams.get("dietary") ?? ""}
              onChange={(event) => updateParam("dietary", event.target.value)}
            >
              <option value="">All dishes</option>
              <option value="veg">Vegetarian</option>
              <option value="non-veg">Non-vegetarian</option>
            </select>
          </label>
        )}
        {service === "quick-commerce" && (
          <label>
            Pack size
            <select
              aria-label="Filter by pack size"
              value={searchParams.get("pack") ?? ""}
              onChange={(event) => updateParam("pack", event.target.value)}
            >
              <option value="">All pack sizes</option>
              {packSizes.map((pack) => <option value={pack} key={pack}>{pack}</option>)}
            </select>
          </label>
        )}
        {service === "lifestyle" && (
          <>
            <label>
              Color
              <select
                aria-label="Filter by color"
                value={searchParams.get("color") ?? ""}
                onChange={(event) => updateParam("color", event.target.value)}
              >
                <option value="">All colors</option>
                {colors.map((color) => <option value={color} key={color}>{color}</option>)}
              </select>
            </label>
            {sizes.length > 0 && (
              <label>
                Size
                <select
                  aria-label="Filter by size"
                  value={searchParams.get("size") ?? ""}
                  onChange={(event) => updateParam("size", event.target.value)}
                >
                  <option value="">All sizes</option>
                  {sizes.map((size) => <option value={size} key={size}>{size}</option>)}
                </select>
              </label>
            )}
          </>
        )}
        <label className="filter-price">
          Min price
          <input
            aria-label="Minimum price"
            type="number"
            min="0"
            inputMode="numeric"
            value={searchParams.get("minPrice") ?? ""}
            onChange={(event) => updateParam("minPrice", event.target.value)}
          />
        </label>
        <label className="filter-price">
          Max price
          <input
            aria-label="Maximum price"
            type="number"
            min="0"
            inputMode="numeric"
            value={searchParams.get("maxPrice") ?? ""}
            onChange={(event) => updateParam("maxPrice", event.target.value)}
          />
        </label>
      </div>
      <button className="text-button filter-clear" type="button" onClick={clearFilters} disabled={!hasFilters}>
        Clear all filters
      </button>
    </section>
  );
}

export default ProductFilters;
