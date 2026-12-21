import { Link } from "react-router-dom";
import ProductImage from "../common/ProductImage";
import { getFloatingCartSummary } from "../../utils/price.js";

function FloatingCartBar({ service, items }) {
  if (!service || items.length === 0) return null;

  const { subtotal, savings, itemQuantity } = getFloatingCartSummary(items, service);
  const thumbnails = items.slice(0, 3);
  const additionalCount = Math.max(0, items.length - thumbnails.length);

  return (
    <aside
      className="floating-cart-bar"
      aria-label={`${itemQuantity} ${itemQuantity === 1 ? "item" : "items"} in your ${service} cart`}
    >
      <div className="floating-cart-thumbnails" aria-hidden="true">
        {thumbnails.map((item) => (
          <ProductImage
            key={item.cartItemKey}
            className="floating-cart-thumbnail"
            src={item.image}
            alt=""
          />
        ))}
        {additionalCount > 0 && <span className="floating-cart-more">+{additionalCount}</span>}
      </div>
      <div className="floating-cart-summary" aria-live="polite">
        <strong>{itemQuantity} {itemQuantity === 1 ? "item" : "items"}</strong>
        <span>Cart total · ₹{subtotal.toLocaleString("en-IN")}</span>
      </div>
      <div className="floating-cart-savings">
        <small>You save</small>
        <strong>₹{savings.toLocaleString("en-IN")}</strong>
      </div>
      <Link className="floating-cart-link" to={`/${service}/cart`}>
        Go to Cart <span aria-hidden="true">→</span>
      </Link>
    </aside>
  );
}

export default FloatingCartBar;
