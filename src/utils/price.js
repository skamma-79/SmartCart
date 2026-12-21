import serviceConfig from "../config/serviceConfig.js";
import demoCoupons from "../data/demoCoupons.js";

export function getDiscountPercent(price, mrp) {
  if (!Number.isFinite(price) || !Number.isFinite(mrp) || mrp <= 0 || price >= mrp) {
    return 0;
  }

  return Math.round(((mrp - price) / mrp) * 100);
}

export function getDeliveryFee(subtotal, service) {
  const config = serviceConfig[service];

  if (!config) {
    throw new TypeError(`Invalid SmartCart service: ${String(service)}`);
  }

  if (!Number.isFinite(subtotal) || subtotal < 0) {
    throw new RangeError("Order subtotal must be a non-negative number.");
  }

  return subtotal === 0 || subtotal >= config.freeDeliveryAbove
    ? 0
    : config.deliveryFee;
}

export function getDemoCouponsForService(service) {
  return Object.entries(demoCoupons)
    .filter(([, coupon]) => coupon.services.includes(service))
    .map(([code, coupon]) => ({ code, ...coupon }));
}

export function validateDemoCoupon(code, service, subtotal) {
  const normalizedCode = String(code ?? "").trim().toUpperCase();

  if (!normalizedCode) {
    return { valid: false, error: "Enter a demo coupon code." };
  }

  const coupon = demoCoupons[normalizedCode];
  if (!coupon) {
    return { valid: false, error: "That demo coupon code is not recognized." };
  }
  if (!coupon.services.includes(service)) {
    return { valid: false, error: "That demo coupon is set up for another storefront." };
  }
  if (subtotal <= 0) {
    return { valid: false, error: "Add an item before applying a demo coupon." };
  }
  if (subtotal < coupon.minimumSubtotal) {
    const amountNeeded = coupon.minimumSubtotal - subtotal;
    return {
      valid: false,
      error: `Add ₹${amountNeeded.toLocaleString("en-IN")} more to use this demo coupon.`,
    };
  }

  const discount = Math.min(
    coupon.maxDiscount,
    Math.round((subtotal * coupon.discountPercent) / 100),
  );

  return { valid: true, code: normalizedCode, coupon, discount };
}

export function getOrderTotals(items, service, couponCode = null) {
  if (!Array.isArray(items)) {
    throw new TypeError("Order items must be an array.");
  }

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const mrpTotal = items.reduce((total, item) => total + item.mrp * item.quantity, 0);
  const savings = Math.max(0, mrpTotal - subtotal);
  const couponResult = couponCode
    ? validateDemoCoupon(couponCode, service, subtotal)
    : null;
  const couponSavings = couponResult?.valid ? couponResult.discount : 0;
  const handling = Number.isFinite(serviceConfig[service]?.handlingFee)
    ? Math.max(0, serviceConfig[service].handlingFee)
    : 0;
  const delivery = getDeliveryFee(subtotal, service);
  const totalDiscount = savings + couponSavings;

  return {
    subtotal,
    mrpTotal,
    savings,
    couponSavings,
    totalDiscount,
    delivery,
    handling,
    total: Math.max(0, subtotal + delivery + handling - couponSavings),
  };
}

export function getFloatingCartSummary(items, service) {
  const totals = getOrderTotals(items, service);
  const itemQuantity = items.reduce((total, item) => total + item.quantity, 0);

  return { ...totals, itemQuantity };
}
