import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import storefronts from "../data/storefronts";
import EmptyState from "../components/common/EmptyState";
import ProductGrid from "../components/product/ProductGrid";
import QuantityControl from "../components/common/QuantityControl";
import ProductImage from "../components/common/ProductImage";
import { useCartToast } from "../components/common/useCartToast.js";
import { addToCart } from "../store/cartSlice";
import { addToWishlist, removeFromWishlist } from "../store/wishlistSlice";
import { SectionHeading } from "./PageParts";

function ProductDetailPage() {
  const { service, productId } = useParams();
  const store = storefronts[service];
  const product = store.products.find((item) => item.id === productId);
  const dispatch = useDispatch();
  const showCartToast = useCartToast();
  const wishlist = useSelector((state) => state.wishlist[service] ?? []);
  const productKey = `${service}/${productId}`;
  const [selection, setSelection] = useState(() => ({
    productKey,
    variantId: product?.variants[0]?.id ?? "",
    quantity: 1,
    added: false,
  }));
  const activeSelection = selection.productKey === productKey
    ? selection
    : { productKey, variantId: product?.variants[0]?.id ?? "", quantity: 1, added: false };
  const { variantId, quantity, added } = activeSelection;

  if (!product) {
    return <EmptyState headingLevel="h1" title="We couldn't find that pick" description="It may have moved. There are plenty more things to discover." actionLabel="Back to storefront" actionTo={`/${service}`} />;
  }

  const selectedVariant = product.variants.find((variant) => variant.id === variantId) ?? product.variants[0];
  const price = selectedVariant.price;
  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const related = store.products
    .filter((item) => item.id !== product.id && item.categorySlug === product.categorySlug)
    .slice(0, 3);

  function handleAddToCart() {
    dispatch(addToCart({
      service,
      product,
      selectedVariantId: selectedVariant.id,
      selectedVariant,
      quantity,
    }));
    showCartToast({ service, productName: product.name, quantity });
    setSelection({ ...activeSelection, added: true });
  }

  function handleWishlist() {
    dispatch(
      isWishlisted
        ? removeFromWishlist({ service, productId: product.id })
        : addToWishlist({ service, product }),
    );
  }

  const productDetails = service === "food"
    ? [
      ["Dietary", product.meta.dietaryType === "veg" ? "Vegetarian" : "Non-vegetarian"],
      ["Preparation", product.meta.prepEta],
      ["Portion", selectedVariant.label],
      ["Kitchen", product.brandOrVendor],
    ]
    : service === "quick-commerce"
      ? [
        ["Pack size", selectedVariant.label],
        ["Product type", product.meta.productType],
        ["Delivery", product.deliveryEta],
        ["Brand", product.brandOrVendor],
      ]
      : [
        ["Brand", product.brandOrVendor],
        ["Option", selectedVariant.label],
        ["Details", product.meta.unit],
        ...(product.meta.specs ?? []).map((spec, index) => [`Feature ${index + 1}`, spec]),
      ];

  const visibleProductDetails = productDetails.filter(([, value]) => value);

  return (
    <div className="page-container product-detail-page">
      <div className="breadcrumbs"><Link to={`/${service}`}>{store.name}</Link><span>/</span><Link to={`/${service}/category/${product.categorySlug}`}>{store.categories.find((item) => item.slug === product.categorySlug)?.name}</Link><span>/</span><span>{product.name}</span></div>
      <article className="product-detail">
        <div className="detail-art">
          <ProductImage
            className="detail-image"
            src={product.image}
            alt={product.name}
          />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{product.brandOrVendor}</span>
          <h1>{product.name}</h1>
          <div className="detail-price">
            <strong>₹{price.toLocaleString("en-IN")}</strong>
            <span>Sample price</span>
          </div>
          <p className="detail-description">{product.meta.description}</p>
          <label className="variant-label" htmlFor="variant-select">{service === "food" ? "Choose your portion" : "Choose an option"}</label>
          <select
            id="variant-select"
            className="variant-select"
            value={selectedVariant.id}
            onChange={(event) => {
              setSelection({
                ...activeSelection,
                variantId: event.target.value,
                added: false,
              });
            }}
          >
            {product.variants.map((variant) => <option value={variant.id} key={variant.id}>{variant.label}</option>)}
          </select>
          <div className="product-specs">
            {visibleProductDetails.map(([label, value]) => (
              <div className="product-spec-row" key={label}>
                <span>{label}</span><strong>{value}</strong>
              </div>
            ))}
          </div>
          <div className="detail-delivery"><span aria-hidden="true">◷</span><div><strong>Arrives in {product.deliveryEta}</strong><small>Delivery timing is an estimate for this demo</small></div></div>
          <div className="detail-purchase-row">
            <QuantityControl
              quantity={quantity}
              onChange={(nextQuantity) => setSelection({
                ...activeSelection,
                quantity: nextQuantity,
                added: false,
              })}
            />
            <button className="button button-primary detail-cta" type="button" onClick={handleAddToCart} disabled={!product.inStock}>
              {product.inStock ? "Add to cart" : "Out of stock"} <span aria-hidden="true">→</span>
            </button>
            <button
              className={`detail-wishlist-button${isWishlisted ? " is-saved" : ""}`}
              type="button"
              onClick={handleWishlist}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={isWishlisted}
            >
              {isWishlisted ? "♥" : "♡"}
            </button>
          </div>
          <p className="detail-stock-status" aria-live="polite">
            {added
              ? `${quantity} ${quantity === 1 ? "item" : "items"} added to your ${store.name} cart.`
              : "Availability has not been verified; this demo allows adding sample listings to your cart."}
          </p>
          {product.meta.sourceUrl && <p className="source-attribution">Product details: <a href={product.meta.sourceUrl} target="_blank" rel="noreferrer">Open Food Facts</a>.</p>}
          <p className="demo-caption">This prototype shows the product experience. Checkout and payment are demo-only.</p>
        </div>
      </article>
      <section className="related-products">
        <SectionHeading eyebrow="More to discover" title="You might also like" />
        <ProductGrid products={related} service={service} />
      </section>
    </div>
  );
}

export default ProductDetailPage;
