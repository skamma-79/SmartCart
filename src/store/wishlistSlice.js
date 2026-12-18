
import { createSlice } from "@reduxjs/toolkit";
import { assertOwnedProduct, assertService } from "./validation.js";

const initialState = {
  food: [],
  "quick-commerce": [],
  lifestyle: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,

  reducers: {
    addToWishlist: (state, action) => {
      const { service, product: submittedProduct } = action.payload;
      const product = assertOwnedProduct(service, submittedProduct);

      const alreadyExists = state[service].some(
        (item) => item.id === product.id
      );

      if (!alreadyExists) {
        state[service].push(product);
      }
    },

    removeFromWishlist: (state, action) => {
      const { service, productId } = action.payload;
      assertOwnedProduct(service, { id: productId, service });

      state[service] = state[service].filter(
        (item) => item.id !== productId
      );
    },

    clearWishlist: (state, action) => {
      const { service } = action.payload;
      assertService(service);
      state[service] = [];
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
