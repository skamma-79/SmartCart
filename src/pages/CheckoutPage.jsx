import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import serviceConfig from "../config/serviceConfig";
import storefronts from "../data/storefronts";
import EmptyState from "../components/common/EmptyState";
import ProductImage from "../components/common/ProductImage";
import { clearCart } from "../store/cartSlice";
import { addOrder } from "../store/ordersSlice";
import { getOrderTotals } from "../utils/price.js";
import { PageIntro } from "./PageParts";

function formatPrice(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function createDemoOrderId() {
  const randomPart = globalThis.crypto?.randomUUID?.().replaceAll("-", "").slice(0, 8)
    ?? Math.random().toString(36).slice(2, 10);
  return `SC-DEMO-${Date.now().toString(36).toUpperCase()}-${randomPart.toUpperCase()}`;
}

function CheckoutPage() {
  const { service } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const config = serviceConfig[service];
  const store = storefronts[service];
  const items = useSelector((state) => state.cart[service] ?? []);
  const [paymentMethod, setPaymentMethod] = useState(config.paymentMethods[0]);
  const [fieldErrors, setFieldErrors] = useState({});
  const { subtotal, savings, delivery, total } = getOrderTotals(items, service);
  const hasUnavailableItems = items.some((item) => !item.inStock);

  if (items.length === 0) {
    return (
      <div className="page-container checkout-page">
        <PageIntro eyebrow={`${store.name} · demo checkout`} title="Almost there." description="A few details, and your demo order will be ready." />
        <EmptyState icon="▱" title="Your cart is empty" description="Add products to this storefront cart before checking out." actionLabel="Explore this storefront" actionTo={`/${service}`} />
      </div>
    );
  }

  if (hasUnavailableItems) {
    return (
      <div className="page-container checkout-page">
        <PageIntro eyebrow={`${store.name} · demo checkout`} title="Almost there." description="A few details, and your demo order will be ready." />
        <EmptyState icon="!" title="Review unavailable items" description="Your cart has products that are currently out of stock. Remove them before continuing." actionLabel="Review your cart" actionTo={`/${service}/cart`} />
      </div>
    );
  }

  function clearFieldError(event) {
    const { name } = event.target;
    setFieldErrors((current) => ({ ...current, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const customer = {
      name: String(formData.get("name") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      address: String(formData.get("address") ?? "").trim(),
      city: String(formData.get("city") ?? "").trim(),
      postalCode: String(formData.get("postalCode") ?? "").trim(),
    };
    const errors = {};

    if (!customer.name) errors.name = "Enter the recipient's name.";
    if (!/^[0-9+\-\s]{10,15}$/.test(customer.phone)) {
      errors.phone = "Enter a phone number using 10–15 digits.";
    }
    if (customer.address.length < 5) errors.address = "Enter a complete delivery address.";
    if (!customer.city) errors.city = "Enter the delivery city.";
    if (!/^[0-9]{6}$/.test(customer.postalCode)) errors.postalCode = "Enter a 6-digit PIN code.";
    if (!config.paymentMethods.includes(paymentMethod)) {
      errors.paymentMethod = "Choose a payment option for this storefront.";
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const order = {
      id: createDemoOrderId(),
      service,
      status: "Demo order",
      createdAt: new Date().toISOString(),
      customer,
      paymentMethod,
      items,
      subtotal,
      savings,
      delivery,
      total,
    };

    dispatch(addOrder({ service, order }));
    dispatch(clearCart({ service }));
    navigate(`/${service}/order-confirmation?orderId=${encodeURIComponent(order.id)}`, { replace: true });
  }

  return (
    <div className="page-container checkout-page">
      <PageIntro eyebrow={`${store.name} · demo checkout`} title="Almost there." description="A few details, and your demo order will be ready." />
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <section className="checkout-section">
            <div className="checkout-section-title"><span>01</span><div><h2>Where should it go?</h2><p>Your details are only used for this demo.</p></div></div>
            <div className="form-grid">
              <label>
                Full name
                <input name="name" autoComplete="name" placeholder="Your name" maxLength="80" aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? "checkout-name-error" : undefined} onChange={clearFieldError} />
                {fieldErrors.name && <small className="field-error" id="checkout-name-error" role="alert">{fieldErrors.name}</small>}
              </label>
              <label>
                Phone number
                <input name="phone" type="tel" autoComplete="tel" placeholder="10-digit mobile number" maxLength="15" aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? "checkout-phone-error" : undefined} onChange={clearFieldError} />
                {fieldErrors.phone && <small className="field-error" id="checkout-phone-error" role="alert">{fieldErrors.phone}</small>}
              </label>
              <label className="form-wide">
                Delivery address
                <input name="address" autoComplete="street-address" placeholder="House number, street and area" maxLength="180" aria-invalid={Boolean(fieldErrors.address)} aria-describedby={fieldErrors.address ? "checkout-address-error" : undefined} onChange={clearFieldError} />
                {fieldErrors.address && <small className="field-error" id="checkout-address-error" role="alert">{fieldErrors.address}</small>}
              </label>
              <label>
                City
                <input name="city" autoComplete="address-level2" placeholder="Jaipur" maxLength="60" aria-invalid={Boolean(fieldErrors.city)} aria-describedby={fieldErrors.city ? "checkout-city-error" : undefined} onChange={clearFieldError} />
                {fieldErrors.city && <small className="field-error" id="checkout-city-error" role="alert">{fieldErrors.city}</small>}
              </label>
              <label>
                PIN code
                <input name="postalCode" autoComplete="postal-code" inputMode="numeric" placeholder="302001" maxLength="6" aria-invalid={Boolean(fieldErrors.postalCode)} aria-describedby={fieldErrors.postalCode ? "checkout-postal-error" : undefined} onChange={clearFieldError} />
                {fieldErrors.postalCode && <small className="field-error" id="checkout-postal-error" role="alert">{fieldErrors.postalCode}</small>}
              </label>
            </div>
          </section>
          <section className="checkout-section">
            <div className="checkout-section-title"><span>02</span><div><h2>How would you like to pay?</h2><p>Payment options available for {store.name}.</p></div></div>
            <div className="payment-options">
              {config.paymentMethods.map((method) => (
                <label className={`payment-option${paymentMethod === method ? " is-selected" : ""}`} key={method}>
                  <input type="radio" name="payment" value={method} checked={paymentMethod === method} onChange={(event) => {
                    setPaymentMethod(event.target.value);
                    setFieldErrors((current) => ({ ...current, paymentMethod: "" }));
                  }} />
                  <span className="payment-radio"></span><span>{method}</span>
                </label>
              ))}
            </div>
            {fieldErrors.paymentMethod && <p className="field-error" role="alert">{fieldErrors.paymentMethod}</p>}
          </section>
          <div className="demo-order-note"><span aria-hidden="true">ⓘ</span><p><strong>Demo Order</strong><br />This is a frontend prototype. No real payment or delivery will take place.</p></div>
          <button className="button button-primary full-button" type="submit">Place demo order · {formatPrice(total)} <span aria-hidden="true">→</span></button>
          <Link className="checkout-back" to={`/${service}/cart`}>← Back to cart</Link>
        </form>
        <aside className="order-summary checkout-order-summary">
          <span className="eyebrow">{store.name} · order summary</span>
          <h2>Your picks</h2>
          <div className="checkout-summary-items">
            {items.map((item) => (
              <article className="checkout-summary-item" key={item.cartItemKey}>
                <ProductImage src={item.image} alt={item.meta.imageKind === "product" ? item.name : ""} />
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.selectedVariant?.label ?? "Selected option"} · Qty {item.quantity}</small>
                  <small>{formatPrice(item.price)} each</small>
                </div>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </article>
            ))}
          </div>
          <div className="summary-line"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <div className="summary-line"><span>Delivery</span><strong>{delivery === 0 ? "Free" : formatPrice(delivery)}</strong></div>
          <div className="summary-line summary-total"><span>Payable · demo only</span><strong>{formatPrice(total)}</strong></div>
          <small className="summary-note">{delivery === 0 ? "Delivery is free for this order." : `Free delivery on orders of ${formatPrice(config.freeDeliveryAbove)} or more.`} Typical delivery: {config.deliveryEta}.</small>
        </aside>
      </div>
    </div>
  );
}

export default CheckoutPage;
