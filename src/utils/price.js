import serviceConfig from "../config/serviceConfig.js";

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

export function getOrderTotals(items, service) {
  if (!Array.isArray(items)) {
    throw new TypeError("Order items must be an array.");
  }

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const mrpTotal = items.reduce((total, item) => total + item.mrp * item.quantity, 0);
  const savings = Math.max(0, mrpTotal - subtotal);
  const delivery = getDeliveryFee(subtotal, service);

  return {
    subtotal,
    mrpTotal,
    savings,
    delivery,
    total: subtotal + delivery,
  };
}