import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import storefronts from "../data/storefronts";
import EmptyState from "../components/common/EmptyState";
import ProductImage from "../components/common/ProductImage";
import { useCartToast } from "../components/common/useCartToast.js";
import { addToCart } from "../store/cartSlice";
import { PageIntro } from "./PageParts";

function formatPrice(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function OrdersPage() {
  const { service } = useParams();
  const dispatch = useDispatch();
  const showCartToast = useCartToast();
  const store = storefronts[service];
  const orders = useSelector((state) => state.orders[service] ?? []);
  const [reorderFeedback, setReorderFeedback] = useState(null);

  function reorder(order) {
    const productsToAdd = order.items.map((item) => {
      const product = store.products.find((candidate) => candidate.id === item.id);
      const variant = product?.variants.find((candidate) => candidate.id === item.selectedVariantId);
      return { item, product, variant };
    });
    const unavailable = productsToAdd.filter(
      ({ product, variant }) => !product?.inStock || !variant,
    );

    if (unavailable.length > 0) {
      const names = unavailable.map(({ item }) => item.name).join(", ");
      setReorderFeedback({
        orderId: order.id,
        message: `Reorder not added. Currently unavailable or changed: ${names}.`,
        isError: true,
      });
      return;
    }

    productsToAdd.forEach(({ item, product, variant }) => {
      dispatch(addToCart({
        service,
        product,
        selectedVariantId: variant.id,
        selectedVariant: variant,
        quantity: item.quantity,
      }));
    });
    showCartToast({
      service,
      productName: `${productsToAdd.length} order ${productsToAdd.length === 1 ? "item" : "items"}`,
      message: "Reorder added to cart",
    });
    setReorderFeedback({
      orderId: order.id,
      message: "Order items were added to this storefront's cart.",
      isError: false,
    });
  }

  return (
    <div className="page-container commerce-page">
      <PageIntro eyebrow={`${store.name} · your history`} title="Orders, old & new" description="Your order history for this storefront lives here." />
      {orders.length === 0 ? (
        <EmptyState icon="▤" title="A fresh page, just for now" description={`Your ${store.name.toLowerCase()} orders will appear here when you have some.`} actionLabel={`Explore ${store.name}`} actionTo={`/${service}`} />
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-card-top">
                <div><span className="order-reference">Order {order.id}</span><small className="order-date">{formatDate(order.createdAt)}</small></div>
                <span className="order-status">{order.status}</span>
              </div>
              <div className="order-products">
                {order.items.map((item) => (
                  <div className="order-product-row" key={item.cartItemKey}>
                    <ProductImage src={item.image} alt={item.name} />
                    <span><strong>{item.name}</strong><small>{item.selectedVariant?.label} · Qty {item.quantity}</small></span>
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                  </div>
                ))}
              </div>
              <div className="order-card-bottom">
                <span>{order.paymentMethod} · Total {formatPrice(order.total)}</span>
                <button className="button button-outline reorder-button" type="button" onClick={() => reorder(order)}>
                  Reorder <span aria-hidden="true">→</span>
                </button>
              </div>
              {reorderFeedback?.orderId === order.id && (
                <div className={`reorder-feedback${reorderFeedback.isError ? " is-error" : ""}`} role={reorderFeedback.isError ? "alert" : "status"}>
                  <span>{reorderFeedback.message}</span>
                  {!reorderFeedback.isError && <Link to={`/${service}/cart`}>View cart</Link>}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
