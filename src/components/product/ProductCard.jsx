import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import ProductImage from "../common/ProductImage";
import { addToCart } from "../../store/cartSlice";
import { addToWishlist, removeFromWishlist } from "../../store/wishlistSlice";

function ProductCard({ product, service: serviceProp, moveToCart = false }) {
  const { service: routeService } = useParams();
  const service = serviceProp ?? routeService;
  const dispatch = useDispatch();
  const isSaved = useSelector((state) =>
    state.wishlist[service]?.some((item) => item.id === product.id) ?? false,
  );
  const quantityInCart = useSelector((state) =>
    state.cart[service]?.reduce(
      (total, item) => item.id === product.id ? total + item.quantity : total,
      0,
    ) ?? 0,
  );
  const defaultVariant = product.variants[0];
  const description = service === "food"
    ? [
      product.meta.dietaryType === "veg" ? "Vegetarian" : "Non-vegetarian",
      product.meta.unit,
    ].filter(Boolean).join(" · ")
    : service === "quick-commerce"
      ? [product.meta.productType, product.meta.unit].filter(Boolean).join(" · ")
      : [product.meta.unit, product.meta.material].filter(Boolean).join(" · ");

  function handleAdd() {
    dispatch(addToCart({
      service,
      product,
      selectedVariantId: defaultVariant.id,
      selectedVariant: defaultVariant,
    }));

    if (moveToCart) {
      dispatch(removeFromWishlist({ service, productId: product.id }));
    }
  }

  function handleWishlist() {
    dispatch(
      isSaved
        ? removeFromWishlist({ service, productId: product.id })
        : addToWishlist({ service, product }),
    );
  }

  return (
    <article className="product-card">
      <Link className="product-art" to={`/${service}/product/${product.id}`} aria-label={`View ${product.name}`}>
        <ProductImage
          className="product-image"
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
      </Link>
      <div className="product-card-body">
        <div className="product-vendor">{product.brandOrVendor}</div>
        <Link className="product-name" to={`/${service}/product/${product.id}`}>{product.name}</Link>
        <p className="product-card-description">{description}</p>
        {service === "food" && (
          <div className="product-delivery-time" aria-label={`Sample delivery time ${product.meta.sampleDeliveryMinutes} minutes`}>
            <span aria-hidden="true">●</span>
            Sample ETA · {product.meta.sampleDeliveryMinutes} min
          </div>
        )}
        <div className="product-card-bottom">
          <div className="product-prices">
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>
            <small>Sample price</small>
          </div>
        </div>
        <div className="product-actions">
          <button
            className={`product-add-button${service === "quick-commerce" ? " quick-add-button" : ""}`}
            type="button"
            onClick={handleAdd}
            disabled={!product.inStock}
            aria-label={
              moveToCart
                ? `Move ${product.name} to cart`
                : service === "quick-commerce" ? `Add ${product.name} to cart` : undefined
            }
          >
            {moveToCart
              ? "Move to cart"
              : quantityInCart > 0
                ? `Add · ${quantityInCart}`
                : service === "quick-commerce" ? "+" : "Add to cart"}
          </button>
          <button
            className={`product-wishlist-button${isSaved ? " is-saved" : ""}`}
            type="button"
            onClick={handleWishlist}
            aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={isSaved}
          >
            {isSaved ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;