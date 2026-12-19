import { createBrowserRouter, Navigate } from "react-router-dom";

import AppShell from "../components/layout/AppShell";
import ServiceGuard from "../components/layout/ServiceGuard";
import ProtectedRoute from "../components/layout/ProtectedRoute";
import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import ProfilePage from "../pages/ProfilePage";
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
      // --- Auth routes (public) ---
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "signup",
        element: <SignupPage />,
      },

      // --- Landing (requires login) ---
      {
        index: true,
        element: (
          <ProtectedRoute>
            <LandingPage />
          </ProtectedRoute>
        ),
      },

      // --- Profile (requires login) ---
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        ),
      },

      // --- Service routes (all protected) ---
      {
        path: ":service",
        element: (
          <ProtectedRoute>
            <ServiceGuard />
          </ProtectedRoute>
        ),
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
      },
    ],
  },
]);

export default router;
