import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import ProductImage from "../common/ProductImage";
import QuantityControl from "../common/QuantityControl";
import { useCartToast } from "../common/useCartToast.js";
import {
  addToCart,
  decrementQuantity,
  incrementQuantity,
  selectCartItemQuantity,
} from "../../store/cartSlice";
import { addToWishlist, removeFromWishlist } from "../../store/wishlistSlice";
import { createCartItemKey } from "../../utils/cartKey.js";

function ProductCard({ product, service: serviceProp, moveToCart = false }) {
  const { service: routeService } = useParams();
  const service = serviceProp ?? routeService;
  const dispatch = useDispatch();
  const showCartToast = useCartToast();
  const isSaved = useSelector((state) =>
    state.wishlist[service]?.some((item) => item.id === product.id) ?? false,
  );
  const defaultVariant = product.variants[0];
  const cartItemKey = createCartItemKey(product.id, defaultVariant.id);
  const quantityInCart = useSelector((state) =>
    selectCartItemQuantity(state, service, cartItemKey),
  );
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
    showCartToast({ service, productName: product.name });

    if (moveToCart) {
      dispatch(removeFromWishlist({ service, productId: product.id }));
    }
  }

  function handleQuantityChange(nextQuantity) {
    dispatch(
      nextQuantity > quantityInCart
        ? incrementQuantity({ service, cartItemKey })
        : decrementQuantity({ service, cartItemKey }),
    );
    if (nextQuantity > quantityInCart) {
      showCartToast({ service, productName: product.name });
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
          {quantityInCart > 0 ? (
            <QuantityControl
              className="card-quantity-control"
              quantity={quantityInCart}
              min={0}
              label={`${product.name} (${defaultVariant.label})`}
              onChange={handleQuantityChange}
            />
          ) : (
            <button
              className="product-add-button"
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock}
              aria-label={moveToCart ? `Move ${product.name} to cart` : `Add ${product.name} to cart`}
            >
              {moveToCart ? "Move to cart" : "Add"}
            </button>
          )}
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
