import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CartToastContext } from "./useCartToast.js";
const AUTO_DISMISS_MS = 4500;

function CartToastProvider({ children }) {
  const [notice, setNotice] = useState(null);
  const timeoutRef = useRef(null);

  const showCartToast = useCallback(({ service, productName, quantity = 1, message }) => {
    window.clearTimeout(timeoutRef.current);
    setNotice({
      id: `${Date.now()}-${service}-${productName}`,
      service,
      productName,
      quantity,
      message: message ?? `${quantity} ${quantity === 1 ? "item" : "items"} added to cart`,
    });
    timeoutRef.current = window.setTimeout(() => setNotice(null), AUTO_DISMISS_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  return (
    <CartToastContext.Provider value={showCartToast}>
      {children}
      {notice && (
        <div className="cart-toast" role="status" aria-live="polite" key={notice.id}>
          <span className="cart-toast-animation" aria-hidden="true">
            <span className="cart-toast-basket">🧺</span>
            <span className="cart-toast-check">✓</span>
          </span>
          <span className="cart-toast-copy">
            <strong>{notice.message}</strong>
            <small>{notice.productName}</small>
          </span>
          <Link className="cart-toast-link" to={`/${notice.service}/cart`}>
            Go to Cart <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </CartToastContext.Provider>
  );
}

export default CartToastProvider;
