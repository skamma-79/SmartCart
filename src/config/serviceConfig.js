
const serviceConfig = {
  food: {
    name: "Food",
    theme: "food",
    deliveryEta: "25–40 mins",
    freeDeliveryAbove: 299,
    deliveryFee: 35,
    paymentMethods: [
      "UPI",
      "Credit/Debit Card",
      "Cash on Delivery"
    ]
  },

  "quick-commerce": {
    name: "Quick Commerce",
    theme: "quick-commerce",
    deliveryEta: "10–15 mins",
    freeDeliveryAbove: 199,
    deliveryFee: 25,
    paymentMethods: [
      "UPI",
      "Digital Wallets",
      "SmartCart Pay (Demo)",
      "COD"
    ]
  },

  lifestyle: {
    name: "Lifestyle",
    theme: "lifestyle",
    deliveryEta: "2–4 days",
    freeDeliveryAbove: 499,
    deliveryFee: 49,
    paymentMethods: [
      "Credit/Debit Card",
      "No-Cost EMI (Demo)",
      "NetBanking",
      "UPI",
      "COD"
    ]
  }
};

export default serviceConfig;
