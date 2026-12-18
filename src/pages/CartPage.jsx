import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import serviceConfig from "../config/serviceConfig";
import storefronts from "../data/storefronts";
import EmptyState from "../components/common/EmptyState";
import QuantityControl from "../components/common/QuantityControl";
import ProductImage from "../components/common/ProductImage";
import {
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from "../store/cartSlice";
import { getOrderTotals } from "../utils/price.js";
import { PageIntro } from "./PageParts";

function CartPage() {
  const { service } = useParams();
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart[service] ?? []);
  const config = serviceConfig[service];
  const store = storefronts[service];
  const { subtotal, delivery, total } = getOrderTotals(items, service);
  const hasUnavailableItems = items.some((item) => !item.inStock);

  return (
    <div className="page-container commerce-page">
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
              onClick={() => dispatch(clearCart({ service }))}
            >
              Clear cart
            </button>
          </div>
          {hasUnavailableItems && (
            <p className="cart-stock-warning" role="status">
              Some saved items are currently unavailable. Remove them to continue.
            </p>
          )}
          <div className="cart-layout">
            <section className="cart-items" aria-label={`${store.name} cart items`}>
              {items.map((item) => (
                <article className="cart-row" key={item.cartItemKey}>
                  <ProductImage className="cart-item-art" src={item.image} alt={item.meta.imageKind === "product" ? item.name : ""} />
                  <div className="cart-item-copy">
                    <span className="product-vendor">{item.brandOrVendor}</span>
                    <strong>{item.name}</strong>
                    <small>{item.selectedVariant?.label ?? item.meta?.unit ?? "Selected option"} · sample option</small>
                    {!item.inStock && <small className="cart-item-unavailable">Currently out of stock</small>}
                    <div className="cart-row-controls">
                      <QuantityControl
                        quantity={item.quantity}
                        min={0}
                        canIncrement={item.inStock}
                        onChange={(nextQuantity) => dispatch(
                          nextQuantity > item.quantity
                            ? incrementQuantity({ service, cartItemKey: item.cartItemKey })
                            : decrementQuantity({ service, cartItemKey: item.cartItemKey }),
                        )}
                      />
                      <button
                        className="remove-cart-item"
                        type="button"
                        aria-label={`Remove ${item.name}, ${item.selectedVariant?.label ?? "selected option"}`}
                        onClick={() => dispatch(removeFromCart({ service, cartItemKey: item.cartItemKey }))}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <strong className="cart-row-price">₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
                </article>
              ))}
              <Link className="text-link" to={`/${service}`}>← Continue exploring</Link>
            </section>
            <aside className="order-summary">
              <span className="eyebrow">A quick recap</span>
              <h2>Order summary</h2>
              <div className="summary-line"><span>Subtotal</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div>
              <div className="summary-line"><span>Delivery</span><strong>{delivery === 0 ? "Free" : `₹${delivery}`}</strong></div>
              <div className="summary-line summary-total"><span>Estimated total</span><strong>₹{total.toLocaleString("en-IN")}</strong></div>
              <small className="summary-note">{delivery === 0 ? "Nice! Delivery is on us." : `Free delivery on orders of ₹${config.freeDeliveryAbove} or more.`}</small>
              {hasUnavailableItems ? (
                <button className="button button-primary full-button" type="button" disabled>Remove unavailable items to continue</button>
              ) : (
                <Link className="button button-primary full-button" to={`/${service}/checkout`}>Continue to checkout <span aria-hidden="true">→</span></Link>
              )}
              <p className="demo-caption">Sample prices · demo order only · no payment will be processed</p>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;