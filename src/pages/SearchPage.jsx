import { useMemo } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import storefronts from "../data/storefronts";
import ProductGrid from "../components/product/ProductGrid";
import EmptyState from "../components/common/EmptyState";
import ProductFilters from "../components/product/ProductFilters";
import { filterProducts } from "../utils/filterProducts.js";
import { PageIntro } from "./PageParts";

function SearchPage() {
  const { service } = useParams();
  const store = storefronts[service];
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const searchParamsKey = searchParams.toString();
  const categoryNames = useMemo(
    () => Object.fromEntries(store.categories.map((category) => [category.slug, category.name])),
    [store.categories],
  );
  const products = useMemo(() => {
    const params = new URLSearchParams(searchParamsKey);
    return filterProducts(store.products, {
      query: params.get("q"),
      category: params.get("category"),
      brand: params.get("brand"),
      sort: params.get("sort"),
      minPrice: params.get("minPrice"),
      maxPrice: params.get("maxPrice"),
      dietary: params.get("dietary"),
      pack: params.get("pack"),
      color: params.get("color"),
      size: params.get("size"),
    }, categoryNames);
  }, [store.products, searchParamsKey, categoryNames]);

  return (
    <div className="page-container listing-page">
      <PageIntro eyebrow={`${store.name} search`} title={query ? `Results for “${query}”` : "Find your next favourite"} description={`A little inspiration from the ${store.name.toLowerCase()} collection.`} />
      <ProductFilters service={service} store={store} showCategory />
      <div className="listing-toolbar"><span>{products.length} {products.length === 1 ? "pick" : "picks"} found</span><span className="scope-chip">{store.icon} Only in {store.name}</span></div>
      {products.length ? (
        <ProductGrid products={products} service={service} />
      ) : (
        <EmptyState icon="⌕" title="No matches just yet" description={query ? `We couldn't find “${query}” with these filters in ${store.name}. Try adjusting them, or browse the storefront.` : `No ${store.name.toLowerCase()} products match these filters. Clear filters or browse the storefront.`} actionLabel="Browse this storefront" actionTo={`/${service}`} />
      )}
    </div>
  );
}

export default SearchPage;