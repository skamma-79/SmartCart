
import { createBrowserRouter, Navigate } from "react-router-dom";

import AppShell from "../components/layout/AppShell";
import ServiceGuard from "../components/layout/ServiceGuard";
import LandingPage from "../pages/LandingPage";
import ServiceHomePage from "../pages/ServiceHomePage";
import CategoryListingPage from "../pages/CategoryListingPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import SearchPage from "../pages/SearchPage";
import WishlistPage from "../pages/WishlistPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import ConfirmationPage from "../pages/ConfirmationPage";
import OrdersPage from "../pages/OrdersPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: ":service",
        element: <ServiceGuard />,
        children: [
          {
            index: true,
            element: <ServiceHomePage />,
          },
          {
            path: "category/:slug",
            element: <CategoryListingPage />,
          },
          {
            path: "product/:productId",
            element: <ProductDetailPage />,
          },
          {
            path: "search",
            element: <SearchPage />,
          },
          {
            path: "wishlist",
            element: <WishlistPage />,
          },
          {
            path: "cart",
            element: <CartPage />,
          },
          {
            path: "checkout",
            element: <CheckoutPage />,
          },
          {
            path: "order-confirmation",
            element: <ConfirmationPage />,
          },
          {
            path: "orders",
            element: <OrdersPage />,
          },
          {
            path: "*",
            element: <Navigate to="/" replace />,
          },
        ],
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      }
    ],
  },
]);

export default router;
