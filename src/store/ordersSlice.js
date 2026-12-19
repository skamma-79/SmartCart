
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
      const validatedOrder = assertDemoOrder(service, order);
      // Re-attach the full structured delivery address if provided (not part of legacy schema)
      const finalOrder = order.deliveryAddress
        ? { ...validatedOrder, deliveryAddress: order.deliveryAddress }
        : validatedOrder;
      state[assertService(service)].unshift(finalOrder);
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
