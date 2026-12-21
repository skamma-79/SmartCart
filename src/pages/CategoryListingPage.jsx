import { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import storefronts from "../data/storefronts";
import ProductGrid from "../components/product/ProductGrid";
import EmptyState from "../components/common/EmptyState";
import ProductFilters from "../components/product/ProductFilters";
import { filterProducts } from "../utils/filterProducts.js";
import { PageIntro } from "./PageParts";

function CategoryListingPage() {
  const { service, slug } = useParams();
  const store = storefronts[service];
  const category = store.categories.find((item) => item.slug === slug);
  const [searchParams] = useSearchParams();
  const searchParamsKey = searchParams.toString();
  const categoryNames = useMemo(
    () => Object.fromEntries(store.categories.map((item) => [item.slug, item.name])),
    [store.categories],
  );
  const products = useMemo(() => {
    const list = store.products.filter((product) => product.categorySlug === slug);
    const params = new URLSearchParams(searchParamsKey);
    return filterProducts(list, {
      query: params.get("q"),
      brand: params.get("brand"),
      sort: params.get("sort"),
      minPrice: params.get("minPrice"),
      maxPrice: params.get("maxPrice"),
      dietary: params.get("dietary"),
      pack: params.get("pack"),
      color: params.get("color"),
      size: params.get("size"),
    }, categoryNames);
  }, [store.products, slug, searchParamsKey, categoryNames]);

  if (!category) {
    return <EmptyState headingLevel="h1" title="That collection is taking a breather" description="Explore the rest of this storefront instead." actionLabel="Back to storefront" actionTo={`/${service}`} />;
  }

  return (
    <div className="page-container listing-page">
      <div className="breadcrumbs"><Link to={`/${service}`}>{store.name}</Link><span>/</span><span>{category.name}</span></div>
      <PageIntro eyebrow="The good stuff, gathered" title={category.name} description={`Explore our ${category.name.toLowerCase()} picks, selected for ${store.name.toLowerCase()}.`} />
      <ProductFilters service={service} store={store} />
      <div className="listing-toolbar">
        <span>{products.length} {products.length === 1 ? "pick" : "picks"} in {category.name}</span>
        <span className="scope-chip">{store.icon} Only in {store.name}</span>
      </div>
      {products.length ? <ProductGrid products={products} service={service} /> : <EmptyState title="No matches in this collection" description="Adjust the filters or clear them to see more picks." actionLabel="Explore all picks" actionTo={`/${service}`} />}
    </div>
  );
}

export default CategoryListingPage;
