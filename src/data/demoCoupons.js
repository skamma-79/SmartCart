const demoCoupons = {
  SMARTDEMO5: {
    services: ["food", "quick-commerce", "lifestyle"],
    discountPercent: 5,
    maxDiscount: 150,
    minimumSubtotal: 0,
  },
  FOODDEMO10: {
    services: ["food"],
    discountPercent: 10,
    maxDiscount: 250,
    minimumSubtotal: 199,
  },
  QUICKDEMO10: {
    services: ["quick-commerce"],
    discountPercent: 10,
    maxDiscount: 200,
    minimumSubtotal: 99,
  },
  LIFESTYLEDEMO10: {
    services: ["lifestyle"],
    discountPercent: 10,
    maxDiscount: 300,
    minimumSubtotal: 299,
  },
};

export default demoCoupons;
