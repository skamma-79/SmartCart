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
          alt={product.meta.imageKind === "representative" ? `${product.name}, representative photo` : product.name}
          loading="lazy"
        />
        {product.meta.imageKind === "representative" && <span className="photo-note">Representative photo</span>}
      </Link>
      <div className="product-card-body">
        <div className="product-vendor">{product.brandOrVendor}</div>
        <Link className="product-name" to={`/${service}/product/${product.id}`}>{product.name}</Link>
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