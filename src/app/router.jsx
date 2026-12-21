import { createBrowserRouter, Navigate } from "react-router-dom";

import AppShell from "../components/layout/AppShell";
import ServiceGuard from "../components/layout/ServiceGuard";
import ProtectedRoute from "../components/layout/ProtectedRoute";

function lazyPage(importPage, guarded = false) {
  return async () => {
    const { default: Page } = await importPage();
    return {
      Component: guarded
        ? function GuardedPage() {
            return <ProtectedRoute><Page /></ProtectedRoute>;
          }
        : Page,
    };
  };
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      // --- Auth routes (public) ---
      {
        path: "login",
        lazy: lazyPage(() => import("../pages/LoginPage")),
      },
      {
        path: "signup",
        lazy: lazyPage(() => import("../pages/SignupPage")),
      },

      // --- Landing (requires login) ---
      {
        index: true,
        lazy: lazyPage(() => import("../pages/LandingPage"), true),
      },

      // --- Profile (requires login) ---
      {
        path: "profile",
        lazy: lazyPage(() => import("../pages/ProfilePage"), true),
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
            lazy: lazyPage(() => import("../pages/ServiceHomePage")),
          },
          {
            path: "category/:slug",
            lazy: lazyPage(() => import("../pages/CategoryListingPage")),
          },
          {
            path: "product/:productId",
            lazy: lazyPage(() => import("../pages/ProductDetailPage")),
          },
          {
            path: "search",
            lazy: lazyPage(() => import("../pages/SearchPage")),
          },
          {
            path: "wishlist",
            lazy: lazyPage(() => import("../pages/WishlistPage")),
          },
          {
            path: "cart",
            lazy: lazyPage(() => import("../pages/CartPage")),
          },
          {
            path: "checkout",
            lazy: lazyPage(() => import("../pages/CheckoutPage")),
          },
          {
            path: "order-confirmation",
            lazy: lazyPage(() => import("../pages/ConfirmationPage")),
          },
          {
            path: "orders",
            lazy: lazyPage(() => import("../pages/OrdersPage")),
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
