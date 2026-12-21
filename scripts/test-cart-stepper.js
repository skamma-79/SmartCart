import assert from "node:assert/strict";

const persistedValues = new Map();
globalThis.window = {
  localStorage: {
    getItem(key) {
      return persistedValues.get(key) ?? null;
    },
    setItem(key, value) {
      persistedValues.set(key, String(value));
    },
  },
};

const [{ default: store }, { default: storefronts }, cart, { getFloatingCartSummary, getOrderTotals, getDeliveryFee, validateDemoCoupon }, coupons, { default: serviceConfig }, { assertDemoOrder }] = await Promise.all([
  import("../src/app/store.js"),
  import("../src/data/storefronts.js"),
  import("../src/store/cartSlice.js"),
  import("../src/utils/price.js"),
  import("../src/store/couponSlice.js"),
  import("../src/config/serviceConfig.js"),
  import("../src/store/validation.js"),
]);

function quantity(service, product, variant) {
  return cart.selectCartItemQuantity(
    store.getState(),
    service,
    `${product.id}__${variant.id}`,
  );
}

const foodProduct = storefronts.food.products[0];
const foodRegular = foodProduct.variants[0];
const foodLarge = foodProduct.variants[1];
const groceryProduct = storefronts["quick-commerce"].products[0];
const lifestyleProduct = storefronts.lifestyle.products[0];

assert.equal(quantity("food", foodProduct, foodRegular), 0, "Add button state starts at zero");

store.dispatch(cart.addToCart({
  service: "food",
  product: foodProduct,
  selectedVariantId: foodRegular.id,
  selectedVariant: foodRegular,
}));
assert.equal(quantity("food", foodProduct, foodRegular), 1, "Add creates quantity one");

store.dispatch(cart.incrementQuantity({ service: "food", cartItemKey: `${foodProduct.id}__${foodRegular.id}` }));
assert.equal(quantity("food", foodProduct, foodRegular), 2, "Plus increments immediately");
store.dispatch(cart.decrementQuantity({ service: "food", cartItemKey: `${foodProduct.id}__${foodRegular.id}` }));
assert.equal(quantity("food", foodProduct, foodRegular), 1, "Minus decrements immediately");

store.dispatch(cart.decrementQuantity({ service: "food", cartItemKey: `${foodProduct.id}__${foodRegular.id}` }));
assert.equal(quantity("food", foodProduct, foodRegular), 0, "Decrementing one removes the row and restores Add");

store.dispatch(cart.addToCart({
  service: "food",
  product: foodProduct,
  selectedVariantId: foodRegular.id,
  selectedVariant: foodRegular,
}));
store.dispatch(cart.addToCart({
  service: "food",
  product: foodProduct,
  selectedVariantId: foodLarge.id,
  selectedVariant: foodLarge,
}));
assert.equal(quantity("food", foodProduct, foodRegular), 1, "Regular variant has its own quantity");
assert.equal(quantity("food", foodProduct, foodLarge), 1, "Large variant has an independent quantity");

for (const [service, product] of [
  ["quick-commerce", groceryProduct],
  ["lifestyle", lifestyleProduct],
]) {
  const variant = product.variants[0];
  store.dispatch(cart.addToCart({ service, product, selectedVariantId: variant.id, selectedVariant: variant }));
  assert.equal(quantity(service, product, variant), 1, `${service} keeps its own cart quantity`);
}
assert.equal(store.getState().cart.food.length, 2, "Food cart contains only its two variants");
assert.equal(store.getState().cart["quick-commerce"].length, 1, "Quick Commerce cart is isolated");
assert.equal(store.getState().cart.lifestyle.length, 1, "Lifestyle cart is isolated");

const foodItems = store.getState().cart.food;
const foodSummary = getFloatingCartSummary(foodItems, "food");
assert.equal(foodSummary.itemQuantity, 2, "Floating bar summary totals quantities across variants");
assert.equal(foodSummary.subtotal, foodItems.reduce((total, item) => total + item.price * item.quantity, 0), "Floating bar shows the shared cart subtotal");
assert.equal(foodSummary.savings, foodItems.reduce((total, item) => total + (item.mrp - item.price) * item.quantity, 0), "Floating bar shows MRP-based savings");

const groceryItems = store.getState().cart["quick-commerce"];
const grocerySummary = getFloatingCartSummary(groceryItems, "quick-commerce");
assert.equal(grocerySummary.itemQuantity, 1, "Switching storefronts uses that storefront's quantity only");
assert.equal(grocerySummary.subtotal, groceryItems[0].price, "Switching storefronts uses that storefront's total only");
assert.equal(getFloatingCartSummary([], "lifestyle").itemQuantity, 0, "An empty storefront has no bar quantity");

const foodSubtotal = foodItems.reduce((total, item) => total + item.price * item.quantity, 0);
const quickVariantKey = `${groceryProduct.id}__${groceryProduct.variants[0].id}`;
store.dispatch(cart.incrementQuantity({ service: "quick-commerce", cartItemKey: quickVariantKey }));
store.dispatch(cart.incrementQuantity({ service: "quick-commerce", cartItemKey: quickVariantKey }));
store.dispatch(coupons.applyCoupon({ service: "food", code: "FOODDEMO10" }));
store.dispatch(coupons.applyCoupon({ service: "quick-commerce", code: "QUICKDEMO10" }));
store.dispatch(coupons.applyCoupon({ service: "lifestyle", code: "LIFESTYLEDEMO10" }));
assert.equal(store.getState().coupons.food, "FOODDEMO10", "Food keeps its own demo coupon");
assert.equal(store.getState().coupons["quick-commerce"], "QUICKDEMO10", "Quick Commerce keeps its own demo coupon");
assert.equal(store.getState().coupons.lifestyle, "LIFESTYLEDEMO10", "Lifestyle keeps its own demo coupon");
assert.throws(
  () => store.dispatch(coupons.applyCoupon({ service: "quick-commerce", code: "FOODDEMO10" })),
  /Invalid demo coupon/,
  "A coupon scoped to another storefront cannot be applied",
);

const foodTotals = getOrderTotals(foodItems, "food", "FOODDEMO10");
assert.equal(foodTotals.couponSavings, Math.round(foodSubtotal * 0.1), "Food coupon savings use the shared subtotal formula");
assert.equal(foodTotals.total, foodSubtotal + foodTotals.delivery - foodTotals.couponSavings, "Final payable includes delivery and demo coupon savings once");
assert.equal(foodTotals.totalDiscount, foodTotals.savings + foodTotals.couponSavings, "Total discount combines MRP and coupon savings");
assert.equal(foodTotals.handling, 0, "No handling fee is invented when config has no handling fee");
assert.equal(Number.isFinite(serviceConfig.food.handlingFee), false, "The current storefront config has no handling fee");
assert.equal(getDeliveryFee(298, "food"), serviceConfig.food.deliveryFee, "Food charges delivery below its threshold");
assert.equal(getDeliveryFee(299, "food"), 0, "Food delivery becomes free at its configured threshold");
assert.equal(getDeliveryFee(198, "quick-commerce"), serviceConfig["quick-commerce"].deliveryFee, "Quick Commerce threshold stays storefront specific");
assert.equal(getDeliveryFee(199, "quick-commerce"), 0, "Quick Commerce delivery becomes free at its configured threshold");
assert.equal(getDeliveryFee(498, "lifestyle"), serviceConfig.lifestyle.deliveryFee, "Lifestyle threshold stays storefront specific");
assert.equal(getDeliveryFee(499, "lifestyle"), 0, "Lifestyle delivery becomes free at its configured threshold");
assert.equal(validateDemoCoupon("NOTREAL", "food", foodSubtotal).valid, false, "Unknown demo coupon codes show validation errors");
assert.equal(validateDemoCoupon("FOODDEMO10", "quick-commerce", 500).valid, false, "Wrong-store demo coupons fail validation");
assert.equal(validateDemoCoupon("FOODDEMO10", "food", 198).valid, false, "Demo coupons enforce their configured minimum subtotal");

const order = {
  id: "SC-DEMO-TEST",
  service: "food",
  status: "Demo order",
  createdAt: new Date().toISOString(),
  customer: { name: "Test User", phone: "1234567890", address: "1 Main Road", city: "Jaipur", postalCode: "302001" },
  paymentMethod: serviceConfig.food.paymentMethods[0],
  items: foodItems,
  couponCode: "FOODDEMO10",
  ...foodTotals,
};
assert.equal(assertDemoOrder("food", order).total, foodTotals.total, "Order validation uses the same coupon pricing as Cart and Checkout");

const { default: reloadedStore } = await import("../src/app/store.js?cart-stepper-refresh");
assert.equal(reloadedStore.getState().cart.food.length, 2, "Refresh restores food variants");
assert.equal(reloadedStore.getState().cart["quick-commerce"].length, 1, "Refresh restores Quick Commerce cart");
assert.equal(reloadedStore.getState().cart.lifestyle.length, 1, "Refresh restores Lifestyle cart");
assert.equal(reloadedStore.getState().coupons.food, "FOODDEMO10", "Refresh restores the Food coupon independently");
assert.equal(reloadedStore.getState().coupons["quick-commerce"], "QUICKDEMO10", "Refresh restores the Quick Commerce coupon independently");
assert.equal(reloadedStore.getState().coupons.lifestyle, "LIFESTYLEDEMO10", "Refresh restores the Lifestyle coupon independently");
assert.equal(
  cart.selectCartItemQuantity(reloadedStore.getState(), "food", `${foodProduct.id}__${foodLarge.id}`),
  1,
  "Refresh preserves the selected variant quantity",
);

console.log("Cart controls, coupons, shared pricing, free-delivery thresholds, storefront isolation, and refresh hydration passed.");
