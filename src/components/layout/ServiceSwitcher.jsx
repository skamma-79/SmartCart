import { NavLink } from "react-router-dom";
import storefronts from "../../data/storefronts";

function ServiceSwitcher({ service }) {
  return (
    <nav className="service-switcher" aria-label="Choose a storefront">
      {Object.entries(storefronts).map(([key, store]) => (
        <NavLink
          key={key}
          to={`/${key}`}
          className={`service-tab${service === key ? " is-active" : ""}`}
          aria-current={service === key ? "page" : undefined}
        >
          <span className="service-tab-icon" aria-hidden="true">{store.icon}</span>
          <span>{store.name}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default ServiceSwitcher;