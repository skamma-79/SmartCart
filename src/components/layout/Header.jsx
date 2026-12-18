import { Link, useLocation } from "react-router-dom";
import ServiceSwitcher from "./ServiceSwitcher";
import SearchBar from "../common/SearchBar";

function Header({ service, cartCount }) {
  const location = useLocation();

  return (
    <header className="site-header">
      <div className="header-main">
        <Link className="brand" to="/" aria-label="SmartCart home">
          <span className="brand-mark">s</span>
          <span>smartcart<span className="brand-period">.</span></span>
        </Link>
        <div className="delivery-location">
          <span aria-hidden="true">⌖</span>
          <span><strong>Delivering to</strong><br />Jaipur, Rajasthan</span>
          <span className="location-chevron">⌄</span>
        </div>
        <SearchBar key={`${service}:${location.pathname}:${location.search}`} service={service ?? "food"} />
        <div className="header-actions">
          {service && <Link className="header-action header-orders" to={`/${service}/orders`} aria-label="Order history">
            <span aria-hidden="true">▤</span>
            <span className="action-label">Orders</span>
          </Link>}
          <Link className="header-action" to={service ? `/${service}/wishlist` : "/food/wishlist"} aria-label="Wishlist">
            <span aria-hidden="true">♡</span>
            <span className="action-label">Saved</span>
          </Link>
          <Link className="header-action header-cart" to={service ? `/${service}/cart` : "/food/cart"} aria-label={`Cart${cartCount ? `, ${cartCount} items` : ""}`}>
            <span aria-hidden="true">▱</span>
            <span className="action-label">Cart</span>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>
        </div>
      </div>
      <ServiceSwitcher service={service} />
    </header>
  );
}

export default Header;