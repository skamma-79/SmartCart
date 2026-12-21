import { createSlice } from "@reduxjs/toolkit";
import demoCoupons from "../data/demoCoupons.js";
import { assertService } from "./validation.js";

const initialState = {
  food: null,
  "quick-commerce": null,
  lifestyle: null,
};

const couponSlice = createSlice({
  name: "coupons",
  initialState,
  reducers: {
    applyCoupon: (state, action) => {
      const { service, code } = action.payload;
      assertService(service);
      const normalizedCode = String(code ?? "").trim().toUpperCase();
      const coupon = demoCoupons[normalizedCode];

      if (!coupon || !coupon.services.includes(service)) {
        throw new TypeError(`Invalid demo coupon for ${service}.`);
      }

      state[service] = normalizedCode;
    },
    clearCoupon: (state, action) => {
      const { service } = action.payload;
      state[assertService(service)] = null;
    },
  },
});

export const { applyCoupon, clearCoupon } = couponSlice.actions;
export default couponSlice.reducer;
