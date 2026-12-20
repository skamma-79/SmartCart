import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import serviceConfig from "../../config/serviceConfig";
import storefronts from "../../data/storefronts";
import Header from "./Header";
import Footer from "./Footer";
import BottomNav from "./BottomNav";

function AppShell() {
  const location = useLocation();
  const routeService = location.pathname.split("/")[1];
  const service = Object.hasOwn(serviceConfig, routeService) ? routeService : null;
  const isAuthRoute = location.pathname === "/login" || location.pathname === "/signup";
  const title = getPageTitle(location.pathname);
  const cartCount = useSelector((state) =>
    service
      ? (state.cart[service] ?? []).reduce((total, item) => total + item.quantity, 0)
      : 0,
  );

  useEffect(() => {
    document.title = `${title} | SmartCart`;
  }, [title]);

  return (
    <div className="app-shell" data-service={service ?? "landing"}>
      {!isAuthRoute && <Header service={service} cartCount={cartCount} />}
      <main className="site-main">
        <Outlet />
      </main>
      {!isAuthRoute && <Footer />}
      {service && <BottomNav service={service} cartCount={cartCount} />}
    </div>
  );
}

function getPageTitle(pathname) {
  const [route, section, item] = pathname.split("/").filter(Boolean);

  if (!route) return "Good finds. Good feeling.";
  if (route === "login") return "Log in";
  if (route === "signup") return "Create your account";
  if (route === "profile") return "Your profile";

  const store = storefronts[route];
  if (!store) return "Page not found";
  if (!section) return store.name;
  if (section === "category") {
    return store.categories.find((category) => category.slug === item)?.name ?? "Collection";
  }
  if (section === "product") {
    return store.products.find((product) => product.id === item)?.name ?? "Product";
  }

  const pageTitles = {
    search: "Search",
    wishlist: "Saved picks",
    cart: "Your cart",
    checkout: "Checkout",
    "order-confirmation": "Order confirmation",
    orders: "Order history",
  };

  return pageTitles[section] ?? store.name;
}

export default AppShell;
