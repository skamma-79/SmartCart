import { NavLink } from "react-router-dom";

function BottomNav({ service, cartCount }) {
  const items = [
    { to: `/${service}`, label: "Home", icon: "⌂", end: true },
    { to: `/${service}/search`, label: "Search", icon: "⌕" },
    { to: `/${service}/orders`, label: "Orders", icon: "▤" },
    { to: `/${service}/cart`, label: "Cart", icon: "▱", count: cartCount },
  ];

  return (
    <nav className="bottom-nav" aria-label="Store navigation">
      {items.map((item) => (
        <NavLink key={item.label} to={item.to} end={item.end} className={({ isActive }) => `bottom-nav-item${isActive ? " is-active" : ""}`}>
          <span className="bottom-nav-icon" aria-hidden="true">{item.icon}</span>
          <span>{item.label}</span>
          {item.count > 0 && <span className="bottom-count">{item.count}</span>}
        </NavLink>
      ))}
    </nav>
  );
}

export default BottomNav;