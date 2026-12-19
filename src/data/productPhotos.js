const foodImages = [
  "/images/food/generated/paneer-tikka-meal.jpg",
  "/images/food/generated/dal-makhani-jeera-rice.jpg",
  "/images/food/food-table.webp",
  "/images/food/vendor-products/the-good-bowl.avif",
  "/images/food/vendor-products/big-bowl.avif",
  "/images/food/generated/margherita-pizza.jpg",
  "/images/food/generated/smash-burger.jpg",
  "/images/food/vendor-products/burger-singh.avif",
  "/images/food/food-fries.webp",
  "/images/food/vendor-products/subway.avif",
  "/images/food/vendor-products/chinese-wok.avif",
  "/images/food/vendor-products/momos.avif",
  "/images/food/generated/fried-rice.jpg",
  "/images/food/food-dish.webp",
  "/images/food/generated/chocolate-brownie.jpg",
  "/images/food/vendor-products/premium-cake.avif",
  "/images/food/vendor-products/bakingo.avif",
  "/images/food/vendor-products/mithaiya.avif",
  "/images/food/vendor-products/ghar-ka-swad.avif",
  "/images/food/vendor-products/parntha.avif",
  "/images/food/food-rice.webp",
  "/images/food/vendor-products/kfc.avif",
  "/images/food/vendor-products/greenr-cafe.avif",
  "/images/food/food-salad.webp",
  "/images/food/food-dumplings.webp",
  "/images/food/vendor-products/chawala-s-resturent.avif",
  "/images/food/vendor-products/ganesh-bojnalay.avif",
  "/images/food/vendor-products/dominoz-pizza.avif",
  "/images/food/vendor-products/taco-bell.avif",
  "/images/food/food-noodles.webp",
  "/images/food/vendor-products/sandwich.avif",
  "/images/food/vendor-products/burgjoy.avif",
  "/images/food/vendor-products/la-pino-s-pizza.avif",
  "/images/food/food-burger.webp",
  "/images/food/landing-pizza.webp",
  "/images/food/food-dessert.webp",
  "/images/food/food-12.avif",
  "/images/food/food-bakery.webp",
  "/images/food/vendor-products/natural-ice-cream.avif",
  "/images/food/vendor-products/kings-kulfi.avif",
  "/images/food/vendor-products/choco-cake.avif",
  "/images/food/vendor-products/mcdonals.avif",
  "/images/food/vendor-products/burger-king.avif",
  "/images/food/vendor-products/mccafe.avif",
  "/images/food/vendor-products/startbucks.avif",
];

const missingIds = [
  ...Array.from({ length: 45 }, (_, index) => `food-${String(index + 1).padStart(2, "0")}`),
  ...Array.from({ length: 55 }, (_, index) => `qc-${String(index + 1).padStart(2, "0")}`),
  ...Array.from({ length: 45 }, (_, index) => `life-${String(index + 1).padStart(2, "0")}`),
];

const productPhotos = Object.fromEntries(missingIds.map((id) => [id, null]));
foodImages.forEach((image, index) => {
  productPhotos[`food-${String(index + 1).padStart(2, "0")}`] = image;
});
productPhotos["qc-13"] = "/images/quick-commerce/nutella-3017620422003.jpg";

for (let index = 1; index <= 55; index += 1) {
  const id = `qc-${String(index).padStart(2, "0")}`;
  if (id !== "qc-13") {
    productPhotos[id] = `/images/quick-commerce/generated/${id}.jpg`;
  }
}

for (let index = 1; index <= 45; index += 1) {
  const id = `life-${String(index).padStart(2, "0")}`;
  productPhotos[id] = `/images/lifestyle/generated/${id}.jpg`;
}

export default productPhotos;
