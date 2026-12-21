import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import serviceConfig from "../config/serviceConfig";
import storefronts from "../data/storefronts";
import EmptyState from "../components/common/EmptyState";
import QuantityControl from "../components/common/QuantityControl";
import ProductImage from "../components/common/ProductImage";
import CartRecommendations from "../components/product/CartRecommendations";
import {
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from "../store/cartSlice";
import { applyCoupon, clearCoupon } from "../store/couponSlice.js";
import {
  getDemoCouponsForService,
  getOrderTotals,
  validateDemoCoupon,
} from "../utils/price.js";
import { PageIntro } from "./PageParts";

function formatPrice(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function CartPage() {
  const { service } = useParams();
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart[service] ?? []);
  const couponCode = useSelector((state) => state.coupons?.[service] ?? null);
  const config = serviceConfig[service];
  const store = storefronts[service];
  const [couponDrafts, setCouponDrafts] = useState({});
  const [couponFeedbackByService, setCouponFeedbackByService] = useState({});
  const couponInput = couponDrafts[service] ?? couponCode ?? "";
  const couponFeedback = couponFeedbackByService[service] ?? null;
  const totals = getOrderTotals(items, service, couponCode);
  const { subtotal, savings, couponSavings, totalDiscount, delivery, handling, total } = totals;
  const hasUnavailableItems = items.some((item) => !item.inStock);
  const handlingConfigured = Number.isFinite(config.handlingFee);
  const freeDeliveryThreshold = config.freeDeliveryAbove;
  const deliveryProgress = freeDeliveryThreshold > 0
    ? Math.min(100, (subtotal / freeDeliveryThreshold) * 100)
    : 100;
  const couponValidation = couponCode
    ? validateDemoCoupon(couponCode, service, subtotal)
    : null;
  const couponIsInvalid = Boolean(couponCode && !couponValidation?.valid);

  function updateCouponInput(value) {
    setCouponDrafts((current) => ({ ...current, [service]: value }));
  }

  function updateCouponFeedback(feedback) {
    setCouponFeedbackByService((current) => ({ ...current, [service]: feedback }));
  }

  function handleApplyCoupon(event) {
    event.preventDefault();
    const result = validateDemoCoupon(couponInput, service, subtotal);

    if (!result.valid) {
      updateCouponFeedback({ type: "error", message: result.error });
      return;
    }

    dispatch(applyCoupon({ service, code: result.code }));
    updateCouponInput(result.code);
    updateCouponFeedback({
      type: "success",
      message: `Demo coupon applied: ${formatPrice(result.discount)} simulated savings.`,
    });
  }

  function handleClearCoupon() {
    dispatch(clearCoupon({ service }));
    updateCouponInput("");
    updateCouponFeedback({ type: "success", message: "Demo coupon removed." });
  }

  function handleClearCart() {
    dispatch(clearCart({ service }));
    dispatch(clearCoupon({ service }));
  }

  function clearCouponIfSubtotalInvalid(nextSubtotal) {
    if (couponCode && !validateDemoCoupon(couponCode, service, nextSubtotal).valid) {
      dispatch(clearCoupon({ service }));
      updateCouponInput("");
      updateCouponFeedback({
        type: "error",
        message: "The demo coupon was removed because this cart no longer meets its requirements.",
      });
    }
  }

  function handleRemoveItem(item) {
    clearCouponIfSubtotalInvalid(subtotal - item.price * item.quantity);
    dispatch(removeFromCart({ service, cartItemKey: item.cartItemKey }));
  }

  function handleQuantityChange(item, nextQuantity) {
    clearCouponIfSubtotalInvalid(subtotal + (nextQuantity - item.quantity) * item.price);
    dispatch(
      nextQuantity > item.quantity
        ? incrementQuantity({ service, cartItemKey: item.cartItemKey })
        : decrementQuantity({ service, cartItemKey: item.cartItemKey }),
    );
  }

  return (
    <div className={`page-container commerce-page cart-page${items.length ? " cart-page-has-items" : ""}`}>
      <PageIntro eyebrow={`${store.name} · your bag`} title="Your cart" description="Everything you picked, gathered in one place." />
      {items.length === 0 ? (
        <EmptyState icon="▱" title="Your bag is ready for something good" description={`Add a few ${store.name.toLowerCase()} favourites and they'll show up here.`} actionLabel={`Explore ${store.name}`} actionTo={`/${service}`} />
      ) : (
        <>
          <div className="cart-toolbar">
            <span>{items.length} {items.length === 1 ? "variant" : "variants"} in this storefront cart</span>
            <button
              className="text-button"
              type="button"
              onClick={handleClearCart}
            >
              Clear cart
            </button>
          </div>

          <section className="cart-address-prompt" aria-label="Delivery address">
            <span className="cart-address-icon" aria-hidden="true">⌖</span>
            <span>
              <strong>Choose where to deliver</strong>
              <small>Select or update your saved delivery address before checkout.</small>
            </span>
            <Link to="/profile">Select delivery address <span aria-hidden="true">→</span></Link>
          </section>

          {hasUnavailableItems && (
            <p className="cart-stock-warning" role="status">
              Some saved items are currently unavailable. Remove them to continue.
            </p>
          )}

          <div className="cart-layout">
            <div className="cart-primary-column">
              <section className="cart-items" aria-label={`${store.name} cart items`}>
                {items.map((item) => (
                  <article className="cart-row" key={item.cartItemKey}>
                    <ProductImage className="cart-item-art" src={item.image} alt={item.name} />
                    <div className="cart-item-copy">
                      <span className="product-vendor">{item.brandOrVendor}</span>
                      <strong>{item.name}</strong>
                      <small>{item.selectedVariant?.label ?? item.meta?.unit ?? "Selected option"} · selected variant</small>
                      {!item.inStock && <small className="cart-item-unavailable">Currently out of stock</small>}
                      <div className="cart-row-controls">
                        <QuantityControl
                          quantity={item.quantity}
                          min={0}
                          canIncrement={item.inStock}
                          onChange={(nextQuantity) => handleQuantityChange(item, nextQuantity)}
                        />
                        <button
                          className="remove-cart-item"
                          type="button"
                          aria-label={`Remove ${item.name}, ${item.selectedVariant?.label ?? "selected option"}`}
                          onClick={() => handleRemoveItem(item)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="cart-row-pricing">
                      <span className="cart-price-caption">Selling price</span>
                      <strong>{formatPrice(item.price)} <small>each</small></strong>
                      {item.mrp > item.price
                        ? <del>MRP {formatPrice(item.mrp)}</del>
                        : <span className="cart-price-mrp">MRP {formatPrice(item.mrp)}</span>}
                      <span>Line total · {formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </article>
                ))}
                <Link className="text-link" to={`/${service}`}>← Continue exploring</Link>
              </section>

              <section className="cart-coupon-panel" aria-labelledby="cart-coupon-heading">
                <div>
                  <span className="eyebrow">Demo only</span>
                  <h2 id="cart-coupon-heading">Have a demo coupon?</h2>
                  <p>These codes simulate savings in this prototype. No real merchant offer is checked.</p>
                </div>
                <form className="cart-coupon-form" onSubmit={handleApplyCoupon}>
                  <label className="sr-only" htmlFor="cart-coupon-code">Demo coupon code</label>
                  <input
                    id="cart-coupon-code"
                    type="text"
                    autoComplete="off"
                    autoCapitalize="characters"
                    maxLength="24"
                    placeholder="Enter demo code"
                    value={couponInput}
                    onChange={(event) => {
                      updateCouponInput(event.target.value.toUpperCase());
                      updateCouponFeedback(null);
                    }}
                  />
                  <button className="button button-outline" type="submit">Apply demo code</button>
                </form>
                <div className="cart-demo-codes" aria-label="Available demo coupon codes">
                  {getDemoCouponsForService(service).map((coupon) => (
                    <button
                      key={coupon.code}
                      type="button"
                      onClick={() => {
                        updateCouponInput(coupon.code);
                        updateCouponFeedback(null);
                      }}
                    >
                      {coupon.code} · {coupon.discountPercent}% demo
                    </button>
                  ))}
                </div>
                {couponCode && (
                  <div className="cart-applied-coupon" role="status">
                    <span>
                      <strong>{couponCode}</strong>{" "}
                      {couponValidation?.valid
                        ? `is applied to your ${store.name} cart.`
                        : "is waiting for the cart to meet its demo rules."}
                    </span>
                    <button className="text-button" type="button" onClick={handleClearCoupon}>Remove coupon</button>
                  </div>
                )}
                {couponCode && !couponValidation?.valid && (
                  <p className="cart-coupon-feedback is-error" role="alert">{couponValidation?.error}</p>
                )}
                {couponFeedback && (
                  <p className={`cart-coupon-feedback is-${couponFeedback.type}`} role={couponFeedback.type === "error" ? "alert" : "status"}>
                    {couponFeedback.message}
                  </p>
                )}
              </section>

              <CartRecommendations service={service} store={store} items={items} />
            </div>

            <aside className="order-summary cart-order-summary">
              <span className="eyebrow">A quick recap</span>
              <h2>Order summary</h2>
              <div className="delivery-progress-copy">
                <strong>{delivery === 0 ? "Free delivery unlocked" : `${formatPrice(Math.max(0, freeDeliveryThreshold - subtotal))} away from free delivery`}</strong>
                <small>Threshold for {store.name}: {formatPrice(freeDeliveryThreshold)}</small>
              </div>
              <div
                className="delivery-progress-track"
                role="progressbar"
                aria-label={`${store.name} free delivery progress`}
                aria-valuemin="0"
                aria-valuemax={freeDeliveryThreshold}
                aria-valuenow={Math.min(subtotal, freeDeliveryThreshold)}
              >
                <span style={{ width: `${deliveryProgress}%` }} />
              </div>
              <div className="summary-line"><span>Item Total</span><strong>{formatPrice(subtotal)}</strong></div>
              <div className="summary-line summary-savings"><span>Total Discount</span><strong>−{formatPrice(totalDiscount)}</strong></div>
              {savings > 0 && <div className="summary-line summary-detail"><span>MRP savings</span><strong>−{formatPrice(savings)}</strong></div>}
              {couponSavings > 0 && <div className="summary-line summary-detail"><span>Demo coupon · {couponCode}</span><strong>−{formatPrice(couponSavings)}</strong></div>}
              <div className="summary-line"><span>Delivery Fee</span><strong>{delivery === 0 ? "Free" : formatPrice(delivery)}</strong></div>
              {handlingConfigured && <div className="summary-line"><span>Handling Fee</span><strong>{handling === 0 ? "Free" : formatPrice(handling)}</strong></div>}
              <div className="summary-line summary-total"><span>Final Payable Amount</span><strong>{formatPrice(total)}</strong></div>
              <small className="summary-note">
                {delivery === 0
                  ? "Delivery is free at this cart total."
                  : `Add ${formatPrice(freeDeliveryThreshold - subtotal)} more for free delivery.`}
              </small>
              {hasUnavailableItems || couponIsInvalid ? (
                <button className="button button-primary full-button" type="button" disabled>
                  {hasUnavailableItems ? "Remove unavailable items to continue" : "Review demo coupon to continue"}
                </button>
              ) : (
                <Link className="button button-primary full-button" to={`/${service}/checkout`}>Continue to checkout <span aria-hidden="true">→</span></Link>
              )}
              <p className="demo-caption">Sample prices and simulated coupon rules · no real payment or offers</p>
            </aside>
          </div>

          <div className="mobile-checkout-bar" aria-label="Checkout summary">
            <span><small>Payable · demo total</small><strong>{formatPrice(total)}</strong></span>
            {hasUnavailableItems || couponIsInvalid ? (
              <button className="button button-primary" type="button" disabled>
                {hasUnavailableItems ? "Review unavailable items" : "Review demo coupon"}
              </button>
            ) : (
              <Link className="button button-primary" to={`/${service}/checkout`}>Checkout <span aria-hidden="true">→</span></Link>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
