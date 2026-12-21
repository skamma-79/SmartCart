
import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../store/cartSlice.js";
import couponsReducer from "../store/couponSlice.js";
import wishlistReducer from "../store/wishlistSlice.js";
import ordersReducer from "../store/ordersSlice.js";
import { assertDemoOrder, findCatalogProduct } from "../store/validation.js";
import demoCoupons from "../data/demoCoupons.js";
import { createCartItemKey } from "../utils/cartKey.js";
import { readStorageItem, writeStorageItem } from "../utils/storage.js";

import persistMiddleware from "./persistMiddleware.js";

const STORAGE_KEY = "smartcart_v3_state";
const services = ["food", "quick-commerce", "lifestyle"];

const emptySection = () => Object.fromEntries(services.map((service) => [service, []]));
const emptyCoupons = () => Object.fromEntries(services.map((service) => [service, null]));
const defaultState = () => ({
  cart: emptySection(),
  coupons: emptyCoupons(),
  wishlist: emptySection(),
  orders: emptySection(),
});

const loadPersistedState = () => {
  try {
    const savedData = readStorageItem(STORAGE_KEY);

    if (!savedData) return defaultState();

    const parsedData = JSON.parse(savedData);

    const readSection = (section, sectionName, validateItem) =>
      Object.fromEntries(services.map((service) => {
        const entries = section?.[service];

        if (entries == null) return [service, []];

        if (!Array.isArray(entries)) {
          console.error(`SmartCart hydration error: invalid ${sectionName} for ${service}.`);
          return [service, []];
        }

        const validatedEntries = entries
          .map((entry) => validateItem(entry, service))
          .filter(Boolean);

        if (validatedEntries.length !== entries.length) {
          console.error(`SmartCart hydration error: discarded invalid ${sectionName} entries for ${service}.`);
        }

        return [service, validatedEntries];
      }));

    const validateCartItem = (item, service) => {
      if (!item || item.service !== service || !Number.isInteger(item.quantity) || item.quantity < 1) {
        return null;
      }

      const product = findCatalogProduct(service, item.id);
      const variant = product?.variants.find((option) => option.id === item.selectedVariantId);
      const cartItemKey = product && variant
        ? createCartItemKey(product.id, variant.id)
        : "";

      if (!product || !variant || item.cartItemKey !== cartItemKey) return null;

      return {
        ...product,
        price: variant.price,
        mrp: variant.mrp,
        selectedVariantId: variant.id,
        selectedVariant: variant,
        cartItemKey,
        quantity: item.quantity,
      };
    };

    const validateWishlistItem = (item, service) => {
      if (!item || item.service !== service) return null;
      return findCatalogProduct(service, item.id) ?? null;
    };

    const validateOrder = (order, service) => {
      try {
        const validated = assertDemoOrder(service, order);
        // Preserve deliveryAddress if it was stored
        return order.deliveryAddress
          ? { ...validated, deliveryAddress: order.deliveryAddress }
          : validated;
      } catch {
        return null;
      }
    };

    const normalizedState = {
      cart: readSection(parsedData.cart, "cart", validateCartItem),
      coupons: Object.fromEntries(services.map((service) => {
        const code = String(parsedData.coupons?.[service] ?? "").trim().toUpperCase();
        const coupon = demoCoupons[code];
        return [service, coupon?.services.includes(service) ? code : null];
      })),
      wishlist: readSection(parsedData.wishlist, "wishlist", validateWishlistItem),
      orders: readSection(parsedData.orders, "orders", validateOrder),
    };

    const normalizedJson = JSON.stringify(normalizedState);
    if (normalizedJson !== savedData) {
      try {
        writeStorageItem(STORAGE_KEY, normalizedJson);
      } catch (error) {
        console.error("SmartCart persistence normalization error:", error);
      }
    }

    return normalizedState;
  } catch (error) {
    console.error("SmartCart hydration error:", error);
    return defaultState();
  }
};

const store = configureStore({
  reducer: {
    cart: cartReducer,
    coupons: couponsReducer,
    wishlist: wishlistReducer,
    orders: ordersReducer,
  },

  preloadedState: loadPersistedState(),

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(persistMiddleware),
});

export default store;
