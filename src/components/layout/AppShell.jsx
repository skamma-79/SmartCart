import { useEffect, useMemo } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import serviceConfig from "../../config/serviceConfig";
import storefronts from "../../data/storefronts";
import Header from "./Header";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import FloatingCartBar from "./FloatingCartBar";
import CartToastProvider from "../common/CartToast";

function AppShell() {
  const location = useLocation();
  const routeService = location.pathname.split("/")[1];
  const service = Object.hasOwn(serviceConfig, routeService) ? routeService : null;
  const isAuthRoute = location.pathname === "/login" || location.pathname === "/signup";
  const isCartRoute = location.pathname.split("/")[2] === "cart";
  const metadata = useMemo(
    () => getPageMetadata(location.pathname, location.search),
    [location.pathname, location.search],
  );
  const cartItems = useSelector((state) => (service ? state.cart[service] ?? [] : []));
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const hasFloatingCartBar = Boolean(service && cartItems.length > 0 && !isAuthRoute && !isCartRoute);
  const hasMobileCheckoutBar = Boolean(service && cartItems.length > 0 && isCartRoute);

  useEffect(() => {
    const canonicalUrl = metadata.indexable ? getCanonicalUrl(location.pathname) : null;
    document.title = metadata.title;
    updateMetaTag('name', 'description', fitDescription(metadata.description));
    updateMetaTag('name', 'robots', metadata.indexable ? 'index,follow' : 'noindex,follow');
    updateMetaTag('property', 'og:type', metadata.kind === 'product' ? 'product' : 'website');
    updateMetaTag('property', 'og:site_name', 'SmartCart');
    updateMetaTag('property', 'og:title', metadata.title);
    updateMetaTag('property', 'og:description', fitDescription(metadata.description));
    updateMetaTag('property', 'og:url', canonicalUrl);
    updateMetaTag('property', 'og:image', getAbsoluteAssetUrl(metadata.socialImage));
    updateMetaTag('name', 'twitter:title', metadata.title);
    updateMetaTag('name', 'twitter:description', fitDescription(metadata.description));
    updateMetaTag('name', 'twitter:image', getAbsoluteAssetUrl(metadata.socialImage));
    updateLinkTag('canonical', canonicalUrl);
    updateStructuredData(metadata, canonicalUrl);
  }, [location.pathname, metadata]);

  return (
    <div className={`app-shell${hasFloatingCartBar ? " app-shell-with-cart-bar" : ""}${hasMobileCheckoutBar ? " app-shell-with-cart-cta" : ""}`} data-service={service ?? "landing"}>
      <CartToastProvider>
        {!isAuthRoute && <Header service={service} cartCount={cartCount} />}
        <main className={`site-main${hasFloatingCartBar ? " site-main-with-cart-bar" : ""}`}>
          <Outlet />
        </main>
        {!isAuthRoute && <Footer />}
        {service && <BottomNav service={service} cartCount={cartCount} />}
        {hasFloatingCartBar && <FloatingCartBar service={service} items={cartItems} />}
      </CartToastProvider>
    </div>
  );
}

function getPageMetadata(pathname, search) {
  const [route, section, item] = pathname.split("/").filter(Boolean);
  const searchQuery = new URLSearchParams(search).get("q")?.trim();

  if (!route) {
    return {
      title: "Food, Grocery & Lifestyle Shopping | SmartCart",
      description: "Explore SmartCart's sample food menus, grocery shopping and lifestyle catalogs. Product listings, prices and availability are illustrative.",
      indexable: true,
      kind: "home",
      socialImage: "/images/food/landing-pizza.webp",
    };
  }
  if (route === "login") {
    return { title: "Log In | SmartCart", description: "Log in to your SmartCart account to access your saved storefronts and shopping experience.", indexable: false };
  }
  if (route === "signup") {
    return { title: "Create an Account | SmartCart", description: "Create a SmartCart account to explore food, grocery and lifestyle storefronts.", indexable: false };
  }
  if (route === "profile") {
    return { title: "Your Profile | SmartCart", description: "View your SmartCart profile, saved delivery address and storefront links.", indexable: false };
  }

  const store = storefronts[route];
  if (!store) {
    return { title: "Page Not Found | SmartCart", description: "The requested SmartCart page could not be found.", indexable: false };
  }
  if (!section) {
    const storeDescriptions = {
      food: "Explore sample food menus featuring Indian meals, fast food, street food and desserts. Listings, prices and availability are illustrative.",
      "quick-commerce": "Browse a sample grocery catalog of produce, pantry staples, snacks and home essentials. Listings, prices and availability are illustrative.",
      lifestyle: "Explore a sample lifestyle catalog of fashion, electronics, personal care and accessories. Listings, prices and availability are illustrative.",
    };
    const titleByStore = {
      food: "Food Menus & Meal Ideas | SmartCart",
      "quick-commerce": "Grocery & Quick Commerce Catalog | SmartCart",
      lifestyle: "Lifestyle Shopping Catalog | SmartCart",
    };
    return {
      title: titleByStore[route],
      description: storeDescriptions[route],
      indexable: true,
      kind: "store",
      service: route,
      store,
      socialImage: store.products[0]?.image,
    };
  }
  if (section === "category") {
    const category = store.categories.find((entry) => entry.slug === item);
    const categoryName = category?.name ?? "Collection";
    const descriptions = {
      food: `Browse sample ${categoryName.toLowerCase()} menu listings in SmartCart Food. Prices and availability are illustrative.`,
      "quick-commerce": `Browse sample ${categoryName.toLowerCase()} grocery listings in SmartCart Quick Commerce. Prices and availability are illustrative.`,
      lifestyle: `Explore sample ${categoryName.toLowerCase()} listings in the SmartCart Lifestyle catalog. Prices and availability are illustrative.`,
    };
    const titleContexts = {
      food: "Food Menu Samples",
      "quick-commerce": "Grocery Shopping",
      lifestyle: "Lifestyle Shopping",
    };
    return {
      title: `${categoryName} | ${titleContexts[route]} | SmartCart`,
      description: descriptions[route],
      indexable: Boolean(category),
      kind: "category",
      service: route,
      store,
      category,
      socialImage: store.products.find((product) => product.categorySlug === item)?.image,
    };
  }
  if (section === "product") {
    const product = store.products.find((entry) => entry.id === item);
    if (!product) {
      return { title: `Product Not Found | ${store.name} | SmartCart`, description: `This product is not available in the SmartCart ${store.name} sample catalog.`, indexable: false };
    }
    const categoryName = store.categories.find((category) => category.slug === product.categorySlug)?.name ?? store.name;
    const detail = product.meta.description?.split(".")[0] ?? `${product.name} in the ${categoryName} collection`;
    return {
      title: `${product.name} | ${categoryName} | SmartCart`,
      description: `${detail}. Sample ${store.name.toLowerCase()} catalog listing; price and availability are illustrative.`,
      indexable: true,
      kind: "product",
      service: route,
      store,
      category: store.categories.find((category) => category.slug === product.categorySlug),
      product,
      socialImage: product.image,
    };
  }

  const pageMetadata = {
    search: {
      title: searchQuery ? `Search: ${searchQuery} | ${store.name} | SmartCart` : `Search ${store.name} | SmartCart`,
      description: searchQuery
        ? `Search SmartCart's sample ${store.name.toLowerCase()} catalog for ${searchQuery}. Listings, prices and availability are illustrative.`
        : `Search the sample SmartCart ${store.name.toLowerCase()} catalog by product, category or brand.`,
    },
    wishlist: { title: `Saved ${store.name} Picks | SmartCart`, description: `View products saved from your SmartCart ${store.name} sample catalog.` },
    cart: { title: `${store.name} Cart | SmartCart`, description: `Review sample products and estimated totals in your SmartCart ${store.name} cart.` },
    checkout: { title: `${store.name} Checkout | SmartCart`, description: `Review your SmartCart ${store.name} demo checkout details. Checkout and payment are for demonstration only.` },
    "order-confirmation": { title: `${store.name} Demo Order Confirmation | SmartCart`, description: `View the confirmation details for a saved SmartCart ${store.name} demo order.` },
    orders: { title: `${store.name} Order History | SmartCart`, description: `Review demo orders saved in your SmartCart ${store.name} storefront.` },
  };

  return pageMetadata[section]
    ? { ...pageMetadata[section], indexable: false }
    : { title: `${store.name} | SmartCart`, description: store.description, indexable: false };
}

function updateMetaTag(attribute, name, content) {
  let tag = document.head.querySelector(`meta[${attribute}="${name}"]`);
  if (!content) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, name);
    document.head.append(tag);
  }
  tag.setAttribute("content", content);
}

function updateLinkTag(rel, href) {
  let tag = document.head.querySelector(`link[rel="${rel}"]`);
  if (!href) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", rel);
    document.head.append(tag);
  }
  tag.setAttribute("href", href);
}

function getCanonicalUrl(pathname) {
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return new URL(normalizedPath, getSiteOrigin()).href;
}

function getAbsoluteAssetUrl(assetPath) {
  if (!assetPath) return null;
  try {
    return new URL(assetPath, getSiteOrigin()).href;
  } catch {
    return null;
  }
}

function getSiteOrigin() {
  const configuredSiteUrl = import.meta.env.VITE_SITE_URL?.trim();
  if (configuredSiteUrl) {
    try {
      return new URL(configuredSiteUrl).origin;
    } catch {
      // Use the current deployment origin when the optional URL is invalid.
    }
  }
  return window.location.origin;
}

function updateStructuredData(metadata, canonicalUrl) {
  const scriptId = "smartcart-structured-data";
  if (!metadata.indexable || !canonicalUrl) {
    document.getElementById(scriptId)?.remove();
    return;
  }

  const data = [];
  if (metadata.kind === "home") {
    data.push(
      { "@context": "https://schema.org", "@type": "Organization", name: "SmartCart", url: canonicalUrl },
      { "@context": "https://schema.org", "@type": "WebSite", name: "SmartCart", url: canonicalUrl },
    );
  } else {
    const storeUrl = getCanonicalUrl(`/${metadata.service}`);
    const breadcrumbItems = [{ name: "Home", item: getCanonicalUrl("/") }, { name: metadata.store.name, item: storeUrl }];
    if (metadata.category) {
      breadcrumbItems.push({
        name: metadata.category.name,
        item: getCanonicalUrl(`/${metadata.service}/category/${metadata.category.slug}`),
      });
    }
    if (metadata.product) breadcrumbItems.push({ name: metadata.product.name, item: canonicalUrl });
    data.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: entry.name,
        item: entry.item,
      })),
    });

    if (metadata.product) {
      const productImageUrl = getAbsoluteAssetUrl(metadata.product.image);
      data.push({
        "@context": "https://schema.org",
        "@type": "Product",
        name: metadata.product.name,
        description: metadata.product.meta.description,
        category: metadata.category?.name,
        ...(productImageUrl ? { image: productImageUrl } : {}),
        url: canonicalUrl,
      });
    }
  }

  let script = document.getElementById(scriptId);
  if (!script) {
    script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    document.head.append(script);
  }
  script.textContent = JSON.stringify(data);
}

function fitDescription(description) {
  if (description.length <= 160) return description;
  return `${description.slice(0, 157).replace(/\s+\S*$/, "").trim()}...`;
}

export default AppShell;
