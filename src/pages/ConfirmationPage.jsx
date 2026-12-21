import { Link, useParams, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import storefronts from "../data/storefronts";
import serviceConfig from "../config/serviceConfig";
import EmptyState from "../components/common/EmptyState";

function formatPrice(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function ConfirmationPage() {
  const { service } = useParams();
  const [searchParams] = useSearchParams();
  const store = storefronts[service];
  const config = serviceConfig[service];
  const orderId = searchParams.get("orderId");
  const orders = useSelector((state) => state.orders[service] ?? []);
  const order = orders.find((item) => item.id === orderId);

  if (!order) {
    return (
      <div className="page-container confirmation-page">
        <EmptyState headingLevel="h1" icon="▤" title="No matching demo order" description="This confirmation may have expired. Your saved orders remain available in this storefront's history." actionLabel="View order history" actionTo={`/${service}/orders`} />
      </div>
    );
  }

  return (
    <div className="page-container confirmation-page">
      <section className="confirmation-card">
        <span className="confirmation-check" aria-hidden="true">✓</span>
        <span className="eyebrow">{store.name} · demo order</span>
        <h1>That’s a wrap!</h1>
        <p>Your order has been saved in this browser. This is a prototype confirmation — nothing has been charged or dispatched.</p>
        <div className="confirmation-details">
          <span><small>Order reference</small><strong>{order.id}</strong></span>
          <span><small>Placed</small><strong>{formatDate(order.createdAt)}</strong></span>
        </div>
        <div className="confirmation-order-items">
          {order.items.map((item) => (
            <div className="confirmation-order-item" key={item.cartItemKey}>
              <span>{item.name}<small>{item.selectedVariant?.label} · Qty {item.quantity}</small></span>
              <strong>{formatPrice(item.price * item.quantity)}</strong>
            </div>
          ))}
        </div>
        <div className="confirmation-totals">
          <div className="summary-line"><span>Subtotal</span><strong>{formatPrice(order.subtotal)}</strong></div>
          {(order.savings ?? 0) > 0 && <div className="summary-line summary-savings"><span>MRP savings</span><strong>−{formatPrice(order.savings)}</strong></div>}
          {(order.couponSavings ?? 0) > 0 && <div className="summary-line summary-savings"><span>Demo coupon · {order.couponCode}</span><strong>−{formatPrice(order.couponSavings)}</strong></div>}
          <div className="summary-line summary-savings"><span>Total Discount</span><strong>−{formatPrice(order.totalDiscount ?? order.savings ?? 0)}</strong></div>
          <div className="summary-line"><span>Delivery</span><strong>{order.delivery === 0 ? "Free" : formatPrice(order.delivery)}</strong></div>
          {Number.isFinite(config.handlingFee) && <div className="summary-line"><span>Handling Fee</span><strong>{(order.handling ?? 0) === 0 ? "Free" : formatPrice(order.handling)}</strong></div>}
          <div className="summary-line summary-total"><span>Final Payable · demo only</span><strong>{formatPrice(order.total)}</strong></div>
        </div>
        <div className="confirmation-details confirmation-delivery-details">
          <span><small>Payment option</small><strong>{order.paymentMethod} · demo only</strong></span>
          <span><small>Typical delivery</small><strong>{config.deliveryEta}</strong></span>
        </div>
        <p className="confirmation-customer">
          {order.customer.name} &middot;{" "}
          {order.deliveryAddress
            ? [
                order.deliveryAddress.houseNumber,
                order.deliveryAddress.street,
                order.deliveryAddress.city,
                order.deliveryAddress.state,
                order.deliveryAddress.pinCode,
              ].filter(Boolean).join(", ")
            : `${order.customer.address}, ${order.customer.city} ${order.customer.postalCode}`}
        </p>
        <div className="confirmation-actions">
          <Link className="button button-primary" to={`/${service}/orders`}>View order history</Link>
          <Link className="button button-outline" to={`/${service}`}>Continue shopping</Link>
        </div>
      </section>
    </div>
  );
}

export default ConfirmationPage;
