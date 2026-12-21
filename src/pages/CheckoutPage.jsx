import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import serviceConfig from "../config/serviceConfig";
import storefronts from "../data/storefronts";
import EmptyState from "../components/common/EmptyState";
import ProductImage from "../components/common/ProductImage";
import AddressFields from "../components/common/AddressFields";
import { clearCart } from "../store/cartSlice";
import { clearCoupon } from "../store/couponSlice.js";
import { addOrder } from "../store/ordersSlice";
import { getOrderTotals, validateDemoCoupon } from "../utils/price.js";
import { useAuth } from "../context/useAuth";
import { emptyAddress } from "../utils/auth";
import { PageIntro } from "./PageParts";

function formatPrice(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function createDemoOrderId() {
  const randomPart =
    globalThis.crypto?.randomUUID?.().replaceAll("-", "").slice(0, 8) ??
    Math.random().toString(36).slice(2, 10);
  return `SC-DEMO-${Date.now().toString(36).toUpperCase()}-${randomPart.toUpperCase()}`;
}

function validateAddress(addr) {
  const errs = {};
  if (!addr.recipientName.trim()) errs.recipientName = "Enter the recipient's name.";
  if (!/^[0-9+\-\s]{10,15}$/.test(addr.phone.trim())) errs.phone = "Enter a valid phone number (10–15 digits).";
  if (!addr.houseNumber.trim()) errs.houseNumber = "Enter the house or flat number.";
  if (!addr.street.trim()) errs.street = "Enter the street or area.";
  if (!addr.city.trim()) errs.city = "Enter the city.";
  if (!addr.state.trim()) errs.state = "Enter the state.";
  if (!/^[0-9]{6}$/.test(addr.pinCode.trim())) errs.pinCode = "Enter a 6-digit PIN code.";
  return errs;
}

function CheckoutPage() {
  const { service } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, updateAddress } = useAuth();

  const config = serviceConfig[service];
  const store = storefronts[service];
  const items = useSelector((state) => state.cart[service] ?? []);
  const couponCode = useSelector((state) => state.coupons?.[service] ?? null);

  const [paymentMethod, setPaymentMethod] = useState(config.paymentMethods[0]);
  const [fieldErrors, setFieldErrors] = useState({});
  const [paymentError, setPaymentError] = useState("");

  // Prefill address from user profile; fall back to empty
  const profileAddress = user?.address ?? emptyAddress();
  const [address, setAddress] = useState(() => ({ ...emptyAddress(), ...profileAddress }));

  const totals = getOrderTotals(items, service, couponCode);
  const { subtotal, savings, couponSavings, totalDiscount, delivery, handling, total } = totals;
  const handlingConfigured = Number.isFinite(config.handlingFee);
  const hasUnavailableItems = items.some((item) => !item.inStock);
  const couponValidation = couponCode
    ? validateDemoCoupon(couponCode, service, subtotal)
    : null;

  if (items.length === 0) {
    return (
      <div className="page-container checkout-page">
        <PageIntro
          eyebrow={`${store.name} · demo checkout`}
          title="Almost there."
          description="A few details, and your demo order will be ready."
        />
        <EmptyState
          icon="▱"
          title="Your cart is empty"
          description="Add products to this storefront cart before checking out."
          actionLabel="Explore this storefront"
          actionTo={`/${service}`}
        />
      </div>
    );
  }

  if (hasUnavailableItems) {
    return (
      <div className="page-container checkout-page">
        <PageIntro
          eyebrow={`${store.name} · demo checkout`}
          title="Almost there."
          description="A few details, and your demo order will be ready."
        />
        <EmptyState
          icon="!"
          title="Review unavailable items"
          description="Your cart has products that are currently out of stock. Remove them before continuing."
          actionLabel="Review your cart"
          actionTo={`/${service}/cart`}
        />
      </div>
    );
  }

  if (couponCode && !couponValidation?.valid) {
    return (
      <div className="page-container checkout-page">
        <PageIntro
          eyebrow={`${store.name} · demo checkout`}
          title="Review your demo coupon."
          description="The cart changed and this demo code no longer meets its rules. Update or remove it in your cart before checkout."
        />
        <EmptyState
          icon="%"
          title="Demo coupon needs attention"
          description={couponValidation.error}
          actionLabel="Return to cart"
          actionTo={`/${service}/cart`}
        />
      </div>
    );
  }

  function handleAddressChange(newAddr) {
    setAddress(newAddr);
    // Clear per-field errors as user edits
    setFieldErrors((prev) => {
      const updated = { ...prev };
      Object.keys(newAddr).forEach((k) => {
        if (updated[k]) delete updated[k];
      });
      return updated;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const addrErrors = validateAddress(address);
    let pErr = "";
    if (!config.paymentMethods.includes(paymentMethod)) {
      pErr = "Choose a payment option for this storefront.";
    }

    setFieldErrors(addrErrors);
    setPaymentError(pErr);

    if (Object.keys(addrErrors).length > 0 || pErr) return;

    // Build customer object matching validation.js expectation
    const customer = {
      name: address.recipientName.trim(),
      phone: address.phone.trim(),
      // address field in legacy schema = houseNumber + street
      address: [address.houseNumber.trim(), address.street.trim()].filter(Boolean).join(", "),
      city: address.city.trim(),
      postalCode: address.pinCode.trim(),
    };

    const order = {
      id: createDemoOrderId(),
      service,
      status: "Demo order",
      createdAt: new Date().toISOString(),
      customer,
      paymentMethod,
      items,
      couponCode,
      subtotal,
      savings,
      couponSavings,
      totalDiscount,
      delivery,
      handling,
      total,
      // Store full address for display on confirmation/orders pages
      deliveryAddress: { ...address },
    };

    dispatch(addOrder({ service, order }));
    dispatch(clearCart({ service }));
    dispatch(clearCoupon({ service }));

    // Persist the used address back to the user profile for future prefill
    updateAddress(address);

    navigate(
      `/${service}/order-confirmation?orderId=${encodeURIComponent(order.id)}`,
      { replace: true },
    );
  }

  return (
    <div className="page-container checkout-page">
      <PageIntro
        eyebrow={`${store.name} · demo checkout`}
        title="Almost there."
        description="A few details, and your demo order will be ready."
      />
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          {/* Section 01 — Delivery address */}
          <section className="checkout-section">
            <div className="checkout-section-title">
              <span>01</span>
              <div>
                <h2>Where should it go?</h2>
                <p>Your details are only used for this demo.</p>
              </div>
            </div>
            <AddressFields
              values={address}
              onChange={handleAddressChange}
              errors={fieldErrors}
            />
          </section>

          {/* Section 02 — Payment */}
          <section className="checkout-section">
            <div className="checkout-section-title">
              <span>02</span>
              <div>
                <h2>How would you like to pay?</h2>
                <p>Payment options available for {store.name}.</p>
              </div>
            </div>
            <div className="payment-options">
              {config.paymentMethods.map((method) => (
                <label
                  className={`payment-option${paymentMethod === method ? " is-selected" : ""}`}
                  key={method}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(event) => {
                      setPaymentMethod(event.target.value);
                      setPaymentError("");
                    }}
                  />
                  <span className="payment-radio"></span>
                  <span>{method}</span>
                </label>
              ))}
            </div>
            {paymentError && (
              <p className="field-error" role="alert">{paymentError}</p>
            )}
          </section>

          <div className="demo-order-note">
            <span aria-hidden="true">ⓘ</span>
            <p>
              <strong>Demo Order</strong>
              <br />
              This is a frontend prototype. No real payment or delivery will take place.
            </p>
          </div>

          <button
            className="button button-primary full-button"
            type="submit"
          >
            Place demo order · {formatPrice(total)} <span aria-hidden="true">→</span>
          </button>
          <Link className="checkout-back" to={`/${service}/cart`}>← Back to cart</Link>
        </form>

        <aside className="order-summary checkout-order-summary">
          <span className="eyebrow">{store.name} · order summary</span>
          <h2>Your picks</h2>
          <div className="checkout-summary-items">
            {items.map((item) => (
              <article className="checkout-summary-item" key={item.cartItemKey}>
                <ProductImage
                  src={item.image}
                  alt={item.name}
                />
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.selectedVariant?.label ?? "Selected option"} · Qty {item.quantity}</small>
                  <small>{formatPrice(item.price)} each</small>
                </div>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </article>
            ))}
          </div>
          <div className="summary-line">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          {savings > 0 && (
            <div className="summary-line summary-savings">
              <span>MRP savings</span>
              <strong>−{formatPrice(savings)}</strong>
            </div>
          )}
          {couponSavings > 0 && (
            <div className="summary-line summary-savings">
              <span>Demo coupon · {couponCode}</span>
              <strong>−{formatPrice(couponSavings)}</strong>
            </div>
          )}
          <div className="summary-line summary-savings">
            <span>Total Discount</span>
            <strong>−{formatPrice(totalDiscount)}</strong>
          </div>
          <div className="summary-line">
            <span>Delivery</span>
            <strong>{delivery === 0 ? "Free" : formatPrice(delivery)}</strong>
          </div>
          {handlingConfigured && (
            <div className="summary-line">
              <span>Handling Fee</span>
              <strong>{handling === 0 ? "Free" : formatPrice(handling)}</strong>
            </div>
          )}
          <div className="summary-line summary-total">
            <span>Final Payable Amount · demo only</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <small className="summary-note">
            {delivery === 0
              ? "Delivery is free for this order."
              : `Free delivery on orders of ${formatPrice(config.freeDeliveryAbove)} or more.`}{" "}
            Typical delivery: {config.deliveryEta}.
          </small>
        </aside>
      </div>
    </div>
  );
}

export default CheckoutPage;
