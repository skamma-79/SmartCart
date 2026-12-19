import { Link, useLocation } from "react-router-dom";
import ServiceSwitcher from "./ServiceSwitcher";
import SearchBar from "../common/SearchBar";
import { useAuth } from "../../context/useAuth";

function Header({ service, cartCount }) {
  const location = useLocation();
  const { user } = useAuth();

  // Build delivery location label from saved profile address
  const address = user?.address;
  const hasCity = Boolean(address?.city?.trim());
  const hasState = Boolean(address?.state?.trim());

  let locationLabel;
  if (hasCity && hasState) {
    locationLabel = `${address.city.trim()}, ${address.state.trim()}`;
  } else if (hasCity) {
    locationLabel = address.city.trim();
  } else {
    locationLabel = "Add delivery address";
  }

  const locationTitle = hasCity ? "Delivering to" : "Set location";

  return (
    <header className="site-header">
      <div className="header-main">
        <Link className="brand" to="/" aria-label="SmartCart home">
          <span className="brand-mark">s</span>
          <span>smartcart<span className="brand-period">.</span></span>
        </Link>

        <Link className="delivery-location" to="/profile" aria-label={locationLabel}>
          <span aria-hidden="true">⌖</span>
          <span>
            <strong>{locationTitle}</strong>
            <br />
            {locationLabel}
          </span>
          <span className="location-chevron">⌄</span>
        </Link>

        <SearchBar
          key={`${service}:${location.pathname}:${location.search}`}
          service={service ?? "food"}
        />

        <div className="header-actions">
          {service && (
            <Link
              className="header-action header-orders"
              to={`/${service}/orders`}
              aria-label="Order history"
            >
              <span aria-hidden="true">▤</span>
              <span className="action-label">Orders</span>
            </Link>
          )}
          <Link
            className="header-action"
            to={service ? `/${service}/wishlist` : "/food/wishlist"}
            aria-label="Wishlist"
          >
            <span aria-hidden="true">♡</span>
            <span className="action-label">Saved</span>
          </Link>
          <Link
            className="header-action header-cart"
            to={service ? `/${service}/cart` : "/food/cart"}
            aria-label={`Cart${cartCount ? `, ${cartCount} items` : ""}`}
          >
            <span aria-hidden="true">▱</span>
            <span className="action-label">Cart</span>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>
          {user && (
            <Link
              className="header-action header-profile"
              to="/profile"
              aria-label={`Profile: ${user.username}`}
            >
              <span className="profile-avatar-mini" aria-hidden="true">
                {user.username.slice(0, 1).toUpperCase()}
              </span>
              <span className="action-label">Profile</span>
            </Link>
          )}
        </div>
      </div>
      <ServiceSwitcher service={service} />
    </header>
  );
}

export default Header;
