import foodProducts from "./foodProducts.js";
import quickCommerceProducts from "./quickCommerceProducts.js";
import lifestyleProducts from "./lifestyleProducts.js";

const storefronts = {
  food: {
    name: "Food",
    icon: "🍔",
    eyebrow: "Restaurant menu sample",
    headline: "Familiar favourites, thoughtfully gathered.",
    description: "Browse sample menus of Indian meals, street-food favourites and desserts.",
    heroNote: "Product photos for every menu pick",
    promo: "Demo menu",
    promoCaption: "Prices and availability are illustrative",
    categories: [
      { slug: "indian-meals", name: "Indian Meals & Thalis", icon: "🍛" },
      { slug: "fast-food", name: "Fast Food", icon: "🍕" },
      { slug: "street-food", name: "Chinese & Street Food", icon: "🥡" },
      { slug: "bakery-desserts", name: "Bakery & Desserts", icon: "🍰" },
    ],
    products: foodProducts,
    benefits: ["Illustrative menu listings", "Sample portion options", "No live seller inventory"],
  },
  "quick-commerce": {
    name: "Quick Commerce",
    icon: "🧺",
    eyebrow: "Everyday grocery samples",
    headline: "A considered list of daily essentials.",
    description: "Explore a frontend sample catalog of fresh produce, pantry staples and home essentials.",
    heroNote: "Product photos for every grocery pick",
    promo: "Sample catalog",
    promoCaption: "No live price or stock information",
    categories: [
      { slug: "fresh-produce", name: "Fresh Fruits & Vegetables", icon: "🥑" },
      { slug: "staples-kitchen", name: "Staples & Kitchen", icon: "🫙" },
      { slug: "snacks-beverages", name: "Snacks & Beverages", icon: "🥤" },
      { slug: "home-cleaning", name: "Home & Cleaning Essentials", icon: "🧹" },
    ],
    products: quickCommerceProducts,
    benefits: ["Illustrative grocery listings", "Sample pack options", "No live inventory"],
  },
  lifestyle: {
    name: "Lifestyle",
    icon: "👕",
    eyebrow: "Lifestyle catalog sample",
    headline: "Style, tech and self-care essentials.",
    description: "Browse illustrative clothing, electronics, beauty and accessory listings.",
    heroNote: "Product photos for every catalog pick",
    promo: "Demo catalog",
    promoCaption: "Brands, prices and availability are not live",
    categories: [
      { slug: "fashion", name: "Fashion (Men & Women)", icon: "👗" },
      { slug: "electronics-audio", name: "Electronics & Audio", icon: "🎧" },
      { slug: "beauty-care", name: "Beauty & Personal Care", icon: "🧴" },
      { slug: "accessories", name: "Accessories", icon: "👜" },
    ],
    products: lifestyleProducts,
    benefits: ["Illustrative product listings", "Sample size and color options", "No live seller inventory"],
  },
};

export default storefronts;
