import serviceConfig from "../config/serviceConfig.js";
import storefronts from "../data/storefronts.js";
import { getOrderTotals, validateDemoCoupon } from "../utils/price.js";
import { createCartItemKey } from "../utils/cartKey.js";

export function assertService(service) {
  if (typeof service !== "string" || !Object.hasOwn(serviceConfig, service)) {
    throw new TypeError(`Invalid SmartCart service: ${String(service)}`);
  }

  return service;
}

export function findCatalogProduct(service, productId) {
  if (typeof service !== "string" || !Object.hasOwn(storefronts, service)) {
    return undefined;
  }

  return storefronts[service].products.find((product) => product.id === productId);
}

export function assertOwnedProduct(service, submittedProduct) {
  assertService(service);

  if (
    !submittedProduct ||
    typeof submittedProduct !== "object" ||
    submittedProduct.service !== service ||
    typeof submittedProduct.id !== "string"
  ) {
    throw new TypeError(`Product payload does not belong to ${service}.`);
  }

  const product = findCatalogProduct(service, submittedProduct.id);

  if (!product) {
    throw new RangeError(`Product ${submittedProduct.id} is not in the ${service} catalog.`);
  }

  return product;
}

export function assertDemoOrder(service, submittedOrder) {
  assertService(service);

  if (!submittedOrder || typeof submittedOrder !== "object" || Array.isArray(submittedOrder)) {
    throw new TypeError("An order record is required.");
  }

  if (submittedOrder.service !== undefined && submittedOrder.service !== service) {
    throw new TypeError(`Order payload does not belong to ${service}.`);
  }

  if (
    typeof submittedOrder.id !== "string" ||
    !submittedOrder.id.trim() ||
    !Number.isFinite(Date.parse(submittedOrder.createdAt)) ||
    submittedOrder.status !== "Demo order"
  ) {
    throw new TypeError("Order ID, date, and demo status are required.");
  }

  if (!serviceConfig[service].paymentMethods.includes(submittedOrder.paymentMethod)) {
    throw new TypeError(`Payment method is not available for ${service}.`);
  }

  const customer = submittedOrder.customer;
  const customerFields = ["name", "phone", "address", "city", "postalCode"];
  if (
    !customer ||
    customerFields.some((field) => typeof customer[field] !== "string" || !customer[field].trim()) ||
    !/^[0-9+\-\s]{10,15}$/.test(customer.phone) ||
    !/^[0-9]{6}$/.test(customer.postalCode)
  ) {
    throw new TypeError("Order customer and delivery details are invalid.");
  }

  if (!Array.isArray(submittedOrder.items) || submittedOrder.items.length === 0) {
    throw new TypeError("An order must contain at least one product.");
  }

  const items = submittedOrder.items.map((item) => {
    const product = assertOwnedProduct(service, item);
    const variant = product.variants.find((option) => option.id === item.selectedVariantId);
    const cartItemKey = variant ? createCartItemKey(product.id, variant.id) : "";

    if (
      !variant ||
      item.cartItemKey !== cartItemKey ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1
    ) {
      throw new TypeError(`Order item ${product.id} has an invalid variant or quantity.`);
    }

    return {
      ...product,
      price: variant.price,
      mrp: variant.mrp,
      selectedVariantId: variant.id,
      selectedVariant: variant,
      cartItemKey,
      quantity: item.quantity,
    };
  });

  if (
    submittedOrder.couponCode != null &&
    !validateDemoCoupon(submittedOrder.couponCode, service, items.reduce(
      (subtotal, item) => subtotal + item.price * item.quantity,
      0,
    )).valid
  ) {
    throw new TypeError(`Order coupon is not valid for ${service}.`);
  }

  const totals = getOrderTotals(items, service, submittedOrder.couponCode ?? null);
  const { subtotal, savings, delivery, total } = totals;
  const expectedTotals = { subtotal, savings, delivery, total };
  for (const field of ["couponSavings", "totalDiscount", "handling"]) {
    if (Object.hasOwn(submittedOrder, field)) expectedTotals[field] = totals[field];
  }
  const totalsMatch = Object.entries(expectedTotals).every(
    ([field, expected]) => Number.isFinite(submittedOrder[field]) && submittedOrder[field] === expected,
  );

  if (!totalsMatch) {
    throw new TypeError("Order totals do not match the catalog and delivery rules.");
  }

  return {
    ...submittedOrder,
    service,
    customer: Object.fromEntries(customerFields.map((field) => [field, customer[field].trim()])),
    items,
    subtotal,
    savings,
    couponCode: submittedOrder.couponCode ?? null,
    couponSavings: totals.couponSavings,
    totalDiscount: totals.totalDiscount,
    delivery,
    handling: totals.handling,
    total,
  };
}
