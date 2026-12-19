import createCatalog from "./createCatalog.js";

const p = (id, category, name, brand, price, mrp, rating, reviews, inStock, eta, emoji, tone, meta, variants) =>
  [id, category, name, brand, price, mrp, rating, reviews, inStock, eta, emoji, tone, meta, variants];

const quickCommerceProducts = createCatalog("quick-commerce", [
  p("qc-01","fresh-produce","Tomatoes","SmartCart Fresh",38,50,4.5,320,true,"12 mins","🍅","rose",{unit:"500 g",productType:"fresh produce"},[{id:"500g",label:"500 g",price:38,mrp:50},{id:"1kg",label:"1 kg",price:72,mrp:98}]),
  p("qc-02","fresh-produce","Oranges","Orchard Select",89,119,4.6,414,true,"12 mins","🍊","peach",{unit:"4 pieces",productType:"fresh produce"},[{id:"4pc",label:"4 pieces",price:89,mrp:119},{id:"1kg",label:"1 kg",price:149,mrp:199}]),
  p("qc-03","fresh-produce","Baby Spinach","Green Basket",35,45,4.4,198,true,"10 mins","🥬","mint",{unit:"200 g",productType:"fresh produce"},[{id:"200g",label:"200 g",price:35,mrp:45},{id:"400g",label:"400 g",price:65,mrp:89}]),
  p("qc-04","fresh-produce","Bananas","SmartCart Fresh",49,65,4.7,715,true,"11 mins","🍌","yellow",{unit:"6 pieces",productType:"fresh produce"},[{id:"6pc",label:"6 pieces",price:49,mrp:65},{id:"12pc",label:"12 pieces",price:89,mrp:119}]),
  p("qc-05","fresh-produce","Hass Avocados","Orchard Select",129,169,4.3,146,false,"14 mins","🥑","mint",{unit:"2 pieces",productType:"fresh produce"},[{id:"2pc",label:"2 pieces",price:129,mrp:169},{id:"4pc",label:"4 pieces",price:239,mrp:319}]),
  p("qc-06","staples-kitchen","Whole Wheat Atta","Golden Harvest",215,249,4.7,892,true,"10 mins","🌾","cream",{unit:"5 kg",productType:"staple"},[{id:"2kg",label:"2 kg",price:99,mrp:119},{id:"5kg",label:"5 kg",price:215,mrp:249}]),
  p("qc-07","staples-kitchen","Aged Basmati Rice","Grain & Field",189,229,4.6,434,true,"12 mins","🍚","yellow",{unit:"1 kg",productType:"staple"},[{id:"1kg",label:"1 kg",price:189,mrp:229},{id:"5kg",label:"5 kg",price:849,mrp:1049}]),
  p("qc-08","staples-kitchen","Whole Masoor Dal","Daily Harvest",79,99,4.5,325,true,"11 mins","🫘","peach",{unit:"500 g",productType:"staple"},[{id:"500g",label:"500 g",price:79,mrp:99},{id:"1kg",label:"1 kg",price:149,mrp:189}]),
  p("qc-09","staples-kitchen","Sunflower Oil","Good Roots",179,219,4.4,288,true,"13 mins","🫒","yellow",{unit:"1 L",productType:"cooking oil"},[{id:"500ml",label:"500 ml",price:99,mrp:129},{id:"1l",label:"1 L",price:179,mrp:219}]),
  p("qc-10","staples-kitchen","Sugar","Kitchen Basics",54,69,4.3,206,true,"10 mins","🍚","cream",{unit:"1 kg",productType:"staple"},[{id:"500g",label:"500 g",price:29,mrp:39},{id:"1kg",label:"1 kg",price:54,mrp:69}]),
  p("qc-11","snacks-beverages","Potato Chips","Good Crunch",35,45,4.4,517,true,"10 mins","🥔","yellow",{unit:"48 g",productType:"snack"},[{id:"48g",label:"48 g",price:35,mrp:45},{id:"family",label:"Family pack",price:79,mrp:99}]),
  p("qc-12","snacks-beverages","Cold Coffee","Brew Day",79,99,4.5,281,true,"12 mins","🥤","cream",{unit:"250 ml",productType:"beverage"},[{id:"250ml",label:"250 ml",price:79,mrp:99},{id:"4pack",label:"Pack of 4",price:279,mrp:359}]),
  p("qc-13","staples-kitchen","Nutella","Ferrero, Nutella",299,299,null,null,true,"11 mins","","cream",{unit:"400 g e",productType:"Hazelnut and cocoa spread",sourceName:"Open Food Facts",sourceUrl:"https://world.openfoodfacts.org/product/3017620422003/nutella",barcode:"3017620422003"},[{id:"400g",label:"400 g e",price:299,mrp:299}]),
  p("qc-14","snacks-beverages","Orange Juice","Pressed Daily",69,89,4.2,167,true,"13 mins","🧃","rose",{unit:"250 ml",productType:"beverage"},[{id:"250ml",label:"250 ml",price:69,mrp:89},{id:"1l",label:"1 L",price:199,mrp:259}]),
  p("qc-15","home-cleaning","Dish Soap","Bright Home",99,125,4.3,526,true,"10 mins","🧴","mint",{unit:"500 ml",productType:"dish care"},[{id:"500ml",label:"500 ml",price:99,mrp:125},{id:"refill",label:"750 ml refill",price:129,mrp:169}]),
  p("qc-16","home-cleaning","Laundry Liquid","Bright Home",189,239,4.5,413,true,"12 mins","🫧","lavender",{unit:"1 L",productType:"laundry care"},[{id:"500ml",label:"500 ml",price:109,mrp:139},{id:"1l",label:"1 L",price:189,mrp:239}]),
  p("qc-17","home-cleaning","Multi-Surface Cleaner","Fresh Nest",119,149,4.2,183,true,"11 mins","🧼","yellow",{unit:"500 ml",productType:"home care"},[{id:"500ml",label:"500 ml",price:119,mrp:149},{id:"1l",label:"1 L",price:199,mrp:259}]),
  p("qc-18","home-cleaning","Facial Tissues","Cloud Nine",69,89,4.1,142,true,"10 mins","🧻","peach",{unit:"Pack of 3",productType:"paper goods"},[{id:"3pack",label:"Pack of 3",price:69,mrp:89},{id:"6pack",label:"Pack of 6",price:129,mrp:169}]),

  p("qc-19","fresh-produce","Broccoli","Green Basket",59,79,4.5,224,true,"12 mins","🥦","mint",{unit:"1 piece",productType:"fresh produce"},[{id:"piece",label:"1 piece",price:59,mrp:79},{id:"2piece",label:"2 pieces",price:109,mrp:149}]),
  p("qc-20","fresh-produce","Carrots","SmartCart Fresh",45,59,4.6,381,true,"11 mins","🥕","peach",{unit:"500 g",productType:"fresh produce"},[{id:"500g",label:"500 g",price:45,mrp:59},{id:"1kg",label:"1 kg",price:79,mrp:109}]),
  p("qc-21","fresh-produce","Green Capsicum","Green Basket",49,69,4.4,176,true,"12 mins","🫑","mint",{unit:"500 g",productType:"fresh produce"},[{id:"500g",label:"500 g",price:49,mrp:69},{id:"1kg",label:"1 kg",price:89,mrp:119}]),
  p("qc-22","fresh-produce","Potatoes","SmartCart Fresh",42,55,4.5,492,true,"10 mins","🥔","yellow",{unit:"1 kg",productType:"fresh produce"},[{id:"1kg",label:"1 kg",price:42,mrp:55},{id:"2kg",label:"2 kg",price:79,mrp:99}]),
  p("qc-23","fresh-produce","Onions","SmartCart Fresh",39,49,4.3,602,true,"10 mins","🧅","rose",{unit:"1 kg",productType:"fresh produce"},[{id:"1kg",label:"1 kg",price:39,mrp:49},{id:"2kg",label:"2 kg",price:74,mrp:94}]),
  p("qc-24","fresh-produce","Cucumber","Green Basket",35,49,4.4,263,true,"11 mins","🥒","mint",{unit:"500 g",productType:"fresh produce"},[{id:"500g",label:"500 g",price:35,mrp:49},{id:"1kg",label:"1 kg",price:62,mrp:79}]),
  p("qc-25","fresh-produce","Strawberries","Orchard Select",149,199,4.7,238,true,"14 mins","🍓","rose",{unit:"200 g",productType:"fresh produce"},[{id:"200g",label:"200 g",price:149,mrp:199},{id:"400g",label:"400 g",price:279,mrp:349}]),
  p("qc-26","fresh-produce","Pomegranate","Orchard Select",119,159,4.6,344,true,"13 mins","🍎","rose",{unit:"2 pieces",productType:"fresh produce"},[{id:"2pc",label:"2 pieces",price:119,mrp:159},{id:"4pc",label:"4 pieces",price:219,mrp:279}]),
  p("qc-27","fresh-produce","Coriander","Green Basket",18,25,4.2,189,true,"10 mins","🌿","mint",{unit:"100 g",productType:"fresh herbs"},[{id:"100g",label:"100 g",price:18,mrp:25},{id:"200g",label:"200 g",price:32,mrp:45}]),
  p("qc-28","fresh-produce","Tender Coconut","Orchard Select",79,99,4.8,512,true,"14 mins","🥥","cream",{unit:"1 piece",productType:"fresh produce"},[{id:"1pc",label:"1 piece",price:79,mrp:99},{id:"3pc",label:"Pack of 3",price:219,mrp:279}]),

  p("qc-29","staples-kitchen","Toor Dal","Daily Harvest",139,169,4.6,408,true,"11 mins","🫘","yellow",{unit:"1 kg",productType:"staple"},[{id:"500g",label:"500 g",price:75,mrp:89},{id:"1kg",label:"1 kg",price:139,mrp:169}]),
  p("qc-30","staples-kitchen","Brown Bread","Fresh Oven",55,70,4.5,354,true,"10 mins","🍞","cream",{unit:"400 g",productType:"bakery"},[{id:"400g",label:"400 g",price:55,mrp:70},{id:"800g",label:"800 g",price:99,mrp:129}]),
  p("qc-31","staples-kitchen","Milk","Daily Dairy",33,38,4.7,731,true,"9 mins","🥛","cream",{unit:"1 L",productType:"dairy"},[{id:"500ml",label:"500 ml",price:18,mrp:21},{id:"1l",label:"1 L",price:33,mrp:38}]),
  p("qc-32","staples-kitchen","Eggs","Farm Basket",89,109,4.6,623,true,"11 mins","🥚","cream",{unit:"6 pieces",productType:"dairy and eggs"},[{id:"6pc",label:"6 pieces",price:89,mrp:109},{id:"12pc",label:"12 pieces",price:169,mrp:199}]),
  p("qc-33","staples-kitchen","Plain Curd","Daily Dairy",45,55,4.5,295,true,"10 mins","🥛","cream",{unit:"400 g",productType:"dairy"},[{id:"400g",label:"400 g",price:45,mrp:55},{id:"1kg",label:"1 kg",price:99,mrp:125}]),
  p("qc-34","staples-kitchen","Paneer","Daily Dairy",95,119,4.6,448,true,"11 mins","🧀","yellow",{unit:"200 g",productType:"dairy"},[{id:"200g",label:"200 g",price:95,mrp:119},{id:"400g",label:"400 g",price:179,mrp:219}]),
  p("qc-35","staples-kitchen","Salt","Kitchen Basics",24,30,4.3,312,true,"9 mins","🧂","cream",{unit:"1 kg",productType:"staple"},[{id:"500g",label:"500 g",price:14,mrp:18},{id:"1kg",label:"1 kg",price:24,mrp:30}]),
  p("qc-36","staples-kitchen","Coffee Powder","Brew Day",249,299,4.5,391,true,"12 mins","☕","cream",{unit:"200 g",productType:"beverage"},[{id:"200g",label:"200 g",price:249,mrp:299},{id:"500g",label:"500 g",price:549,mrp:649}]),
  p("qc-37","staples-kitchen","Poha","Daily Harvest",79,99,4.4,207,true,"10 mins","🌾","yellow",{unit:"500 g",productType:"breakfast staple"},[{id:"500g",label:"500 g",price:79,mrp:99},{id:"1kg",label:"1 kg",price:149,mrp:189}]),
  p("qc-38","staples-kitchen","Tea","Morning Leaf",169,199,4.6,438,true,"11 mins","🍵","cream",{unit:"250 g",productType:"beverage"},[{id:"250g",label:"250 g",price:169,mrp:199},{id:"500g",label:"500 g",price:299,mrp:359}]),

  p("qc-39","snacks-beverages","Masala Peanuts","Good Crunch",69,89,4.5,274,true,"10 mins","🥜","yellow",{unit:"200 g",productType:"snack"},[{id:"200g",label:"200 g",price:69,mrp:89},{id:"500g",label:"500 g",price:149,mrp:189}]),
  p("qc-40","snacks-beverages","Chocolate Cookies","Fresh Oven",89,119,4.6,361,true,"11 mins","🍪","cream",{unit:"150 g",productType:"biscuit"},[{id:"150g",label:"150 g",price:89,mrp:119},{id:"300g",label:"300 g",price:169,mrp:219}]),
  p("qc-41","snacks-beverages","Apple Juice","Pressed Daily",99,129,4.3,193,true,"12 mins","🧃","rose",{unit:"1 L",productType:"beverage"},[{id:"250ml",label:"250 ml",price:39,mrp:49},{id:"1l",label:"1 L",price:99,mrp:129}]),
  p("qc-42","snacks-beverages","Packaged Water","Clear Springs",35,45,4.2,426,true,"9 mins","💧","mint",{unit:"1 L",productType:"beverage"},[{id:"1l",label:"1 L",price:35,mrp:45},{id:"6pack",label:"Pack of 6",price:189,mrp:229}]),
  p("qc-43","snacks-beverages","Salted Popcorn","Good Crunch",45,59,4.4,248,true,"10 mins","🍿","yellow",{unit:"70 g",productType:"snack"},[{id:"70g",label:"70 g",price:45,mrp:59},{id:"140g",label:"140 g",price:79,mrp:99}]),
  p("qc-44","snacks-beverages","Green Tea","Morning Leaf",199,249,4.5,316,true,"11 mins","🍵","mint",{unit:"25 bags",productType:"beverage"},[{id:"25bags",label:"25 bags",price:199,mrp:249},{id:"50bags",label:"50 bags",price:349,mrp:429}]),
  p("qc-45","snacks-beverages","Mango Drink","Pressed Daily",59,79,4.2,229,true,"12 mins","🥭","yellow",{unit:"1 L",productType:"beverage"},[{id:"1l",label:"1 L",price:59,mrp:79},{id:"2l",label:"2 L",price:109,mrp:139}]),
  p("qc-46","snacks-beverages","Chocolate Wafers","Good Crunch",69,89,4.4,307,true,"10 mins","🍫","cream",{unit:"Pack of 4",productType:"snack"},[{id:"4pack",label:"Pack of 4",price:69,mrp:89},{id:"8pack",label:"Pack of 8",price:129,mrp:159}]),

  p("qc-47","home-cleaning","Floor Cleaner","Fresh Nest",149,189,4.4,271,true,"11 mins","🧹","mint",{unit:"1 L",productType:"home care"},[{id:"500ml",label:"500 ml",price:89,mrp:109},{id:"1l",label:"1 L",price:149,mrp:189}]),
  p("qc-48","home-cleaning","Toilet Cleaner","Bright Home",129,159,4.3,244,true,"11 mins","🚽","lavender",{unit:"500 ml",productType:"bathroom care"},[{id:"500ml",label:"500 ml",price:129,mrp:159},{id:"1l",label:"1 L",price:219,mrp:269}]),
  p("qc-49","home-cleaning","Garbage Bags","Clean Corner",99,129,4.2,186,true,"10 mins","🗑️","mint",{unit:"Pack of 30",productType:"waste care"},[{id:"30pack",label:"Pack of 30",price:99,mrp:129},{id:"60pack",label:"Pack of 60",price:179,mrp:229}]),
  p("qc-50","home-cleaning","Kitchen Wipes","Cloud Nine",119,149,4.5,213,true,"10 mins","🧻","peach",{unit:"Pack of 20",productType:"paper goods"},[{id:"20pack",label:"Pack of 20",price:119,mrp:149},{id:"40pack",label:"Pack of 40",price:219,mrp:269}]),
  p("qc-51","home-cleaning","Handwash","Bright Home",89,109,4.6,398,true,"10 mins","🧴","mint",{unit:"750 ml",productType:"personal care"},[{id:"250ml",label:"250 ml",price:49,mrp:59},{id:"750ml",label:"750 ml",price:89,mrp:109}]),
  p("qc-52","home-cleaning","Dishwash Scrubbers","Clean Corner",79,99,4.1,154,true,"11 mins","🧽","yellow",{unit:"Pack of 3",productType:"dish care"},[{id:"3pack",label:"Pack of 3",price:79,mrp:99},{id:"6pack",label:"Pack of 6",price:139,mrp:179}]),
  p("qc-53","home-cleaning","Paper Napkins","Cloud Nine",65,85,4.2,172,true,"10 mins","🧻","cream",{unit:"100 sheets",productType:"paper goods"},[{id:"100",label:"100 sheets",price:65,mrp:85},{id:"200",label:"200 sheets",price:119,mrp:149}]),
  p("qc-54","home-cleaning","Room Freshener","Fresh Nest",149,199,4.3,221,true,"12 mins","🌸","lavender",{unit:"200 ml",productType:"home fragrance"},[{id:"200ml",label:"200 ml",price:149,mrp:199},{id:"400ml",label:"400 ml",price:249,mrp:319}]),
  p("qc-55","home-cleaning","Glass Cleaner","Bright Home",109,139,4.4,198,true,"11 mins","🪟","mint",{unit:"500 ml",productType:"home care"},[{id:"500ml",label:"500 ml",price:109,mrp:139},{id:"1l",label:"1 L",price:189,mrp:239}]),
]);

export default quickCommerceProducts;
