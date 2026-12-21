
import { writeStorageItem } from "../utils/storage.js";

const persistMiddleware = (store) => (next) => (action) => {
  const previousState = store.getState();
  const result = next(action);
  const state = store.getState();

  if (
    state.cart === previousState.cart &&
    state.coupons === previousState.coupons &&
    state.wishlist === previousState.wishlist &&
    state.orders === previousState.orders
  ) {
    return result;
  }

  const dataToSave = {
    cart: state.cart,
    coupons: state.coupons,
    wishlist: state.wishlist,
    orders: state.orders,
  };
  writeStorageItem("smartcart_v3_state", JSON.stringify(dataToSave));

  return result;
};

export default persistMiddleware;
