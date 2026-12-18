import { Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import serviceConfig from "../../config/serviceConfig";
import Header from "./Header";
import Footer from "./Footer";
import BottomNav from "./BottomNav";

function AppShell() {
  const location = useLocation();
  const routeService = location.pathname.split("/")[1];
  const service = Object.hasOwn(serviceConfig, routeService) ? routeService : null;
  const cartCount = useSelector((state) =>
    service
      ? (state.cart[service] ?? []).reduce((total, item) => total + item.quantity, 0)
      : 0,
  );

  return (
    <div className="app-shell" data-service={service ?? "landing"}>
      <Header service={service} cartCount={cartCount} />
      <main className="site-main">
        <Outlet />
      </main>
      <Footer />
      {service && <BottomNav service={service} cartCount={cartCount} />}
    </div>
  );
}

export default AppShell;