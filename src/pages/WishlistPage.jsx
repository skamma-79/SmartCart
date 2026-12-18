import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import storefronts from "../data/storefronts";
import ProductGrid from "../components/product/ProductGrid";
import EmptyState from "../components/common/EmptyState";
import { clearWishlist } from "../store/wishlistSlice";
import { PageIntro } from "./PageParts";

function WishlistPage() {
  const { service } = useParams();
  const dispatch = useDispatch();
  const store = storefronts[service];
  const products = useSelector((state) => state.wishlist[service] ?? []);

  return (
    <div className="page-container listing-page">
      <PageIntro eyebrow={`${store.name} · just for you`} title="Your saved picks" description="A little collection of things you might love." />
      {products.length ? (
        <>
          <div className="wishlist-toolbar">
            <span>{products.length} saved {products.length === 1 ? "pick" : "picks"}</span>
            <button
              className="text-button"
              type="button"
              onClick={() => dispatch(clearWishlist({ service }))}
            >
              Clear wishlist
            </button>
          </div>
          <ProductGrid products={products} service={service} moveToCart />
        </>
      ) : (
        <EmptyState icon="♡" title="Keep the good ones close" description="Your saved picks from this storefront will appear here." actionLabel={`Explore ${store.name}`} actionTo={`/${service}`} />
      )}
    </div>
  );
}

export default WishlistPage;