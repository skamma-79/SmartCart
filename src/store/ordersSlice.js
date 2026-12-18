
import { createSlice } from "@reduxjs/toolkit";
import { assertDemoOrder, assertService } from "./validation.js";

const initialState = {
  food: [],
  "quick-commerce": [],
  lifestyle: [],
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    addOrder: (state, action) => {
      const { service, order } = action.payload;
      state[assertService(service)].unshift(assertDemoOrder(service, order));
    },

    clearOrders: (state, action) => {
      const { service } = action.payload;
      assertService(service);
      state[service] = [];
    },
  },
});

export const {
  addOrder,
  clearOrders,
} = ordersSlice.actions;

export default ordersSlice.reducer;
