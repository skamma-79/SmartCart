import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import storefronts from "../data/storefronts";
import serviceConfig from "../config/serviceConfig";
import ProductGrid from "../components/product/ProductGrid";
import ProductImage from "../components/common/ProductImage";
import { BenefitsStrip, CategoryTiles, SectionHeading } from "./PageParts";

/* ─────────────────────────────────────────────
   FOOD MENU STRIP — "What's on your mind?"
───────────────────────────────────────────── */
const FOOD_MENU_ITEMS = [
  { label: "Biryani",      image: "/images/menu/Biryani.avif",         slug: "indian-meals" },
  { label: "Burgers",      image: "/images/menu/Burgar.avif",          slug: "fast-food" },
  { label: "Cakes",        image: "/images/menu/Cakes.avif",           slug: "bakery-desserts" },
  { label: "Chinese",      image: "/images/menu/Chinees.avif",         slug: "street-food" },
  { label: "Coffee",       image: "/images/menu/Coffie.avif",          slug: "bakery-desserts" },
  { label: "Dessert",      image: "/images/menu/Dessart.avif",         slug: "bakery-desserts" },
  { label: "Dosa",         image: "/images/menu/Dosa.avif",            slug: "indian-meals" },
  { label: "Idli",         image: "/images/menu/Idli.avif",            slug: "indian-meals" },
  { label: "Noodles",      image: "/images/menu/Noodles.avif",         slug: "street-food" },
  { label: "North Indian", image: "/images/menu/North Indian.avif",    slug: "indian-meals" },
  { label: "Parantha",     image: "/images/menu/Parantha.avif",    slug: "indian-meals" },
  { label: "Pasta",        image: "/images/menu/Pasta.avif",           slug: "fast-food" },
  { label: "Pizza",        image: "/images/menu/Pizzas.avif",          slug: "fast-food" },
  { label: "Rolls",        image: "/images/menu/Rolls.avif",           slug: "fast-food" },
  { label: "South Indian", image: "/images/menu/South.avif",           slug: "indian-meals" },
];

const AUTO_INTERVAL = 30;
const SCROLL_STEP   = 150;
const RESUME_DELAY  = 1500;

function FoodMenuStrip({ service }) {
  const trackRef  = useRef(null);
  const timerRef  = useRef(null);
  const resumeRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const tick = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (el.scrollLeft >= maxScroll - 2) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollLeft += 1;
    }
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateAutoScroll = () => {
      clearInterval(timerRef.current);
      if (!paused && !motionPreference.matches) {
        timerRef.current = setInterval(tick, AUTO_INTERVAL);
      }
    };

    updateAutoScroll();
    motionPreference.addEventListener("change", updateAutoScroll);
    return () => {
      clearInterval(timerRef.current);
      motionPreference.removeEventListener("change", updateAutoScroll);
    };
  }, [paused, tick]);

  function handleMouseEnter() {
    clearTimeout(resumeRef.current);
    setPaused(true);
  }
  function handleMouseLeave() {
    resumeRef.current = setTimeout(() => setPaused(false), RESUME_DELAY);
  }
  function scrollBy(direction) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * SCROLL_STEP, behavior: "smooth" });
    clearTimeout(resumeRef.current);
    setPaused(true);
    resumeRef.current = setTimeout(() => setPaused(false), RESUME_DELAY);
  }

  return (
    <div className="food-menu-strip-wrapper">
      <div className="food-menu-strip-header">
        <h2 className="food-menu-strip-title">What&rsquo;s on your mind?</h2>
        <div className="food-menu-strip-nav">
          <button className="food-menu-nav-btn" type="button" onClick={() => scrollBy(-1)} aria-label="Scroll left">←</button>
          <button className="food-menu-nav-btn" type="button" onClick={() => scrollBy(1)}  aria-label="Scroll right">→</button>
        </div>
      </div>
      <div
        className="food-menu-strip-track"
        ref={trackRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleMouseEnter}
        onTouchEnd={handleMouseLeave}
      >
        {[...FOOD_MENU_ITEMS, ...FOOD_MENU_ITEMS].map((item, index) => (
          <Link
            key={`${item.label}-${index}`}
            className="food-menu-item"
            to={`/${service}/category/${item.slug}`}
            tabIndex={index >= FOOD_MENU_ITEMS.length ? -1 : 0}
            aria-hidden={index >= FOOD_MENU_ITEMS.length}
          >
            <div className="food-menu-plate">
            <img src={item.image} alt={item.label} className="food-menu-img" width="110" height="110" loading="lazy" decoding="async" />
            </div>
            <span className="food-menu-label">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   RESTAURANT CHAINS SLIDER — "Top restaurant chains"
───────────────────────────────────────────── */
const RESTAURANTS = [
  {
    name: "McDonald's",
    image: "/images/restaurants/McDonal's.avif",
    rating: 4.2,
    deliveryTime: "20–25 mins",
    cuisines: "American, Fast Food, Beverages",
    area: "Civil Lines",
    slug: "fast-food",
  },
  {
    name: "Subway",
    image: "/images/restaurants/Subway.avif",
    rating: 4.3,
    deliveryTime: "15–20 mins",
    cuisines: "Sandwich, Salads, Wrap, Healthy",
    area: "C Scheme",
    slug: "fast-food",
  },
  {
    name: "Domino's Pizza",
    image: "/images/restaurants/Domino's pizza's.avif",
    rating: 4.3,
    deliveryTime: "20–25 mins",
    cuisines: "Pizzas, Italian, Pastas, Desserts",
    area: "Bani Park",
    slug: "fast-food",
  },
  {
    name: "Burger King",
    image: "/images/restaurants/Burgar king.avif",
    rating: 4.1,
    deliveryTime: "25–30 mins",
    cuisines: "Burgers, American, Beverages",
    area: "Malviya Nagar",
    slug: "fast-food",
  },
  {
    name: "Starbucks",
    image: "/images/restaurants/StarBucks coffee.avif",
    rating: 4.5,
    deliveryTime: "20–30 mins",
    cuisines: "Coffee, Beverages, Snacks",
    area: "MI Road",
    slug: "bakery-desserts",
  },
  {
    name: "Bakingo",
    image: "/images/restaurants/Bakingo.avif",
    rating: 4.4,
    deliveryTime: "30–40 mins",
    cuisines: "Bakery, Cakes, Desserts",
    area: "Vaishali Nagar",
    slug: "bakery-desserts",
  },
  {
    name: "Chinese Wok",
    image: "/images/restaurants/Chinese work.avif",
    rating: 4.0,
    deliveryTime: "25–35 mins",
    cuisines: "Chinese, Asian, Noodles",
    area: "Sodala",
    slug: "street-food",
  },
  {
    name: "The Good Bowl",
    image: "/images/restaurants/The good bowl.avif",
    rating: 4.2,
    deliveryTime: "30–40 mins",
    cuisines: "Biryani, North Indian, Thali",
    area: "Jhotwara",
    slug: "indian-meals",
  },
];

function RestaurantChains({ service }) {
  const trackRef  = useRef(null);
  const timerRef  = useRef(null);
  const resumeRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  /* Auto-slide: moves one full card width every 3 seconds */
  const CARD_WIDTH   = 280; // px — matches CSS card width
  const SLIDE_DELAY  = 3000;

  const slideNext = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const next = el.scrollLeft + CARD_WIDTH + 16; // 16 = gap
    if (next >= maxScroll - 10) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      setActiveIdx(0);
    } else {
      el.scrollTo({ left: next, behavior: "smooth" });
      setActiveIdx((i) => Math.min(i + 1, RESTAURANTS.length - 1));
    }
  }, []);

  useEffect(() => {
    if (!paused) {
      timerRef.current = setInterval(slideNext, SLIDE_DELAY);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [paused, slideNext]);

  function pause()  { clearTimeout(resumeRef.current); setPaused(true); }
  function resume() { resumeRef.current = setTimeout(() => setPaused(false), RESUME_DELAY); }

  function scrollManual(direction) {
    const el = trackRef.current;
    if (!el) return;
    const delta = direction * (CARD_WIDTH + 16);
    el.scrollBy({ left: delta, behavior: "smooth" });
    setActiveIdx((i) => Math.max(0, Math.min(RESTAURANTS.length - 1, i + direction)));
    pause();
    resumeRef.current = setTimeout(() => setPaused(false), RESUME_DELAY);
  }

  function goToSlide(idx) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * (CARD_WIDTH + 16), behavior: "smooth" });
    setActiveIdx(idx);
    pause();
    resumeRef.current = setTimeout(() => setPaused(false), RESUME_DELAY);
  }

  return (
    <div className="restaurant-chains-wrapper">
      {/* Header */}
      <div className="restaurant-chains-header">
        <h2 className="restaurant-chains-title">Top restaurant chains near you</h2>
        <div className="restaurant-chains-nav">
          <button className="food-menu-nav-btn" type="button" onClick={() => scrollManual(-1)} aria-label="Previous">←</button>
          <button className="food-menu-nav-btn" type="button" onClick={() => scrollManual(1)}  aria-label="Next">→</button>
        </div>
      </div>

      {/* Scrollable cards */}
      <div
        className="restaurant-chains-track"
        ref={trackRef}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onTouchStart={pause}
        onTouchEnd={resume}
      >
            {RESTAURANTS.map((r) => (
          <Link
            key={r.name}
            className="restaurant-card"
            to={`/${service}/category/${r.slug}`}
          >
            {/* Banner image */}
            <div className="restaurant-card-img-wrap">
              <img src={r.image} alt={r.name} className="restaurant-card-img" width="280" height="160" loading="lazy" decoding="async" />
            </div>

            {/* Info */}
            <div className="restaurant-card-body">
              <h3 className="restaurant-card-name">{r.name}</h3>
              <div className="restaurant-card-meta">
                <span className="restaurant-rating">
                  <span className="restaurant-rating-star" aria-hidden="true">★</span>
                  {r.rating}
                </span>
                <span className="restaurant-dot" aria-hidden="true">•</span>
                <span>{r.deliveryTime}</span>
              </div>
              <p className="restaurant-card-cuisines">{r.cuisines}</p>
              <p className="restaurant-card-area">{r.area}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="restaurant-dots" role="tablist" aria-label="Restaurant slides">
        {RESTAURANTS.map((r, i) => (
          <button
            key={r.name}
            className={`restaurant-dot-btn${i === activeIdx ? " is-active" : ""}`}
            type="button"
            onClick={() => goToSlide(i)}
            aria-label={`Go to ${r.name}`}
            role="tab"
            aria-selected={i === activeIdx}
          />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SERVICE HOME PAGE
───────────────────────────────────────────── */
function ServiceHomePage() {
  const { service } = useParams();
  const store = storefronts[service];
  const config = serviceConfig[service];
  const firstProduct = store.products[0];
  const featuredProducts    = store.products.slice(0, 4);
  const popularProducts     = store.products.slice(4, 8);
  const recommendedProducts = store.products.slice(-4);

  return (
    <div className={`store-home page-container theme-${service}`}>

      {/* Hero */}
      <section className="store-hero">
        <div className="store-hero-copy">
          <span className="hero-kicker"><span className="hero-kicker-dot"></span>{store.eyebrow}</span>
          <h1>{store.headline}</h1>
          <p>{store.description}</p>
          <div className="hero-pills">
            <span>✦ {store.heroNote}</span>
            <span>◷ Sample estimate · {config.deliveryEta}</span>
          </div>
          <Link className="button button-light" to={`/${service}/category/${store.categories[0].slug}`}>
            Explore the edit <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="store-hero-art">
          <ProductImage
            className="hero-product-image"
            src={firstProduct.image}
            alt={firstProduct.name}
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* Food-only sections */}
      {service === "food" ? (
        <>
          <FoodMenuStrip service={service} />
          <RestaurantChains service={service} />
        </>
      ) : (
        <section className="promo-categories">
          <div className="promo-card">
            <span className="promo-label">A little something special</span>
            <strong>{store.promo}</strong>
            <p>{store.promoCaption}</p>
          </div>
          <div className="category-preview">
            <span className="eyebrow">Find your kind of good</span>
            <CategoryTiles service={service} categories={store.categories} />
          </div>
        </section>
      )}

      <BenefitsStrip benefits={store.benefits} deliveryEta={config.deliveryEta} />

      <section className="home-products">
        <SectionHeading eyebrow="Picked for you" title="A few good things" linkTo={`/${service}/category/${store.categories[0].slug}`} linkLabel="Browse all" />
        <ProductGrid products={featuredProducts} service={service} />
      </section>

      <section className="home-products">
        <SectionHeading eyebrow="A few more listings" title="More to explore" linkTo={`/${service}/search`} linkLabel="Explore more" />
        <ProductGrid products={popularProducts} service={service} />
      </section>

      <section className="home-products">
        <SectionHeading eyebrow="A little discovery" title="Picked for your next moment" linkTo={`/${service}/search`} linkLabel="See the collection" />
        <ProductGrid products={recommendedProducts} service={service} />
      </section>

      <section className="service-bottom-banner">
        <div>
          <span className="eyebrow">The SmartCart edit</span>
          <h2>{store.name}, with a little more heart.</h2>
          <p>{store.description}</p>
        </div>
        <Link className="button button-outline" to={`/${service}/search`}>
          Find your next favourite <span aria-hidden="true">↗</span>
        </Link>
      </section>

    </div>
  );
}

export default ServiceHomePage;
