
import { createSlice } from "@reduxjs/toolkit";
import { assertOwnedProduct, assertService } from "./validation.js";
import { createCartItemKey } from "../utils/cartKey.js";

const initialState = {
  food: [],
  "quick-commerce": [],
  lifestyle: [],
};

export function selectCartItemQuantity(state, service, cartItemKey) {
  return state.cart[service]?.find((item) => item.cartItemKey === cartItemKey)?.quantity ?? 0;
}

function findCartItem(state, service, cartItemKey) {
  assertService(service);

  if (typeof cartItemKey !== "string" || !cartItemKey) {
    throw new TypeError("A cartItemKey is required.");
  }

  const item = state[service].find((entry) => entry.cartItemKey === cartItemKey);

  if (!item) {
    throw new RangeError(`Cart item ${cartItemKey} is not in the ${service} cart.`);
  }

  const product = assertOwnedProduct(service, item);
  const expectedKey = createCartItemKey(product.id, item.selectedVariantId);
  const variantExists = product.variants.some((variant) => variant.id === item.selectedVariantId);

  if (item.cartItemKey !== expectedKey || !variantExists) {
    throw new TypeError(`Cart item ${cartItemKey} has an invalid variant key.`);
  }

  return { item, product };
}

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const {
        service,
        product,
        selectedVariantId,
        selectedVariant,
        quantity = 1,
      } = action.payload;

      const catalogProduct = assertOwnedProduct(service, product);
      const selectedOption = catalogProduct.variants.find(
        (variant) => variant.id === selectedVariantId,
      );

      if (!catalogProduct.inStock) {
        throw new RangeError(`Product ${catalogProduct.id} is out of stock.`);
      }

      if (!selectedOption || (selectedVariant && selectedVariant.id !== selectedOption.id)) {
        throw new TypeError(`Invalid variant for product ${catalogProduct.id}.`);
      }

      if (!Number.isInteger(quantity) || quantity < 1) {
        throw new RangeError("Cart quantity must be a positive integer.");
      }

      const cartItemKey = createCartItemKey(catalogProduct.id, selectedOption.id);

      const existingItem = state[service].find(
        (item) => item.cartItemKey === cartItemKey
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state[service].push({
          ...catalogProduct,
          price: selectedOption.price,
          mrp: selectedOption.mrp,
          selectedVariantId: selectedOption.id,
          selectedVariant: selectedOption,
          cartItemKey,
          quantity,
        });
      }
    },

    incrementQuantity: (state, action) => {
      const { service, cartItemKey } = action.payload;
      const { item, product } = findCartItem(state, service, cartItemKey);

      if (!product.inStock) {
        throw new RangeError(`Product ${product.id} is out of stock.`);
      }

      item.quantity += 1;
    },

    decrementQuantity: (state, action) => {
      const { service, cartItemKey } = action.payload;
      const { item } = findCartItem(state, service, cartItemKey);

      if (item.quantity <= 1) {
        state[service] = state[service].filter(
          (entry) => entry.cartItemKey !== cartItemKey,
        );
      } else {
        item.quantity -= 1;
      }
    },

    removeFromCart: (state, action) => {
      const { service, cartItemKey } = action.payload;
      findCartItem(state, service, cartItemKey);

      state[service] = state[service].filter(
        (item) => item.cartItemKey !== cartItemKey
      );
    },

    clearCart: (state, action) => {
      const { service } = action.payload;
      assertService(service);
      state[service] = [];
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
