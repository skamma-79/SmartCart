import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import storefronts from "../data/storefronts";
import serviceConfig from "../config/serviceConfig";
import ProductGrid from "../components/product/ProductGrid";
import ProductImage from "../components/common/ProductImage";
import { BenefitsStrip, CategoryTiles, SectionHeading } from "./PageParts";

// Food menu categories — using your avif images from public/images/menu/
const FOOD_MENU_ITEMS = [
  { label: "Biryani",      image: "/images/menu/Biryani.avif",         slug: "indian-meals-thalis" },
  { label: "Burgers",      image: "/images/menu/Burgar.avif",          slug: "fast-food" },
  { label: "Cakes",        image: "/images/menu/Cakes.avif",           slug: "bakery-desserts" },
  { label: "Chinese",      image: "/images/menu/Chinees.avif",         slug: "chinese-street-food" },
  { label: "Coffee",       image: "/images/menu/Coffie.avif",          slug: "bakery-desserts" },
  { label: "Dessert",      image: "/images/menu/Dessart.avif",         slug: "bakery-desserts" },
  { label: "Dosa",         image: "/images/menu/Dosa.avif",            slug: "indian-meals-thalis" },
  { label: "Idli",         image: "/images/menu/Idli.avif",            slug: "indian-meals-thalis" },
  { label: "Noodles",      image: "/images/menu/Noodles.avif",         slug: "chinese-street-food" },
  { label: "North Indian", image: "/images/menu/North Indian.avif",    slug: "indian-meals-thalis" },
  { label: "Parantha",     image: "/images/menu/Parantha.avif",        slug: "indian-meals-thalis" },
  { label: "Pasta",        image: "/images/menu/Pasta.avif",           slug: "fast-food" },
  { label: "Pizza",        image: "/images/menu/Pizzas.avif",          slug: "fast-food" },
  { label: "Rolls",        image: "/images/menu/Rolls.avif",           slug: "fast-food" },
  { label: "South Indian", image: "/images/menu/South.avif",           slug: "indian-meals-thalis" },
];

// How many pixels to scroll per auto-tick
const SCROLL_STEP = 150;
// Interval between auto-scroll ticks (ms)
const AUTO_INTERVAL = 30;
// Pause auto-scroll when user hovers (ms to wait before resuming)
const RESUME_DELAY = 1500;

function FoodMenuStrip({ service }) {
  const trackRef = useRef(null);
  const timerRef = useRef(null);
  const resumeRef = useRef(null);
  const [paused, setPaused] = useState(false);

  // Continuous auto-scroll — when end is reached, loop back to start
  const tick = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (el.scrollLeft >= maxScroll - 2) {
      // Smooth jump back to start
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollLeft += 1; // pixel-by-pixel smooth drift
    }
  }, []);

  useEffect(() => {
    if (paused) {
      clearInterval(timerRef.current);
    } else {
      timerRef.current = setInterval(tick, AUTO_INTERVAL);
    }
    return () => clearInterval(timerRef.current);
  }, [paused, tick]);

  // Pause on hover, resume after delay
  function handleMouseEnter() {
    clearTimeout(resumeRef.current);
    setPaused(true);
  }
  function handleMouseLeave() {
    resumeRef.current = setTimeout(() => setPaused(false), RESUME_DELAY);
  }

  // Manual nav buttons — scroll by SCROLL_STEP, also briefly pause auto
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
          <button
            className="food-menu-nav-btn"
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
          >
            ←
          </button>
          <button
            className="food-menu-nav-btn"
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
          >
            →
          </button>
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
        {/* Render items twice for seamless loop feel */}
        {[...FOOD_MENU_ITEMS, ...FOOD_MENU_ITEMS].map((item, index) => (
          <Link
            key={`${item.label}-${index}`}
            className="food-menu-item"
            to={`/${service}/category/${item.slug}`}
            tabIndex={index >= FOOD_MENU_ITEMS.length ? -1 : 0}
            aria-hidden={index >= FOOD_MENU_ITEMS.length}
          >
            <div className="food-menu-plate">
              <img
                src={item.image}
                alt={item.label}
                className="food-menu-img"
                loading={index < 8 ? "eager" : "lazy"}
              />
            </div>
            <span className="food-menu-label">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function ServiceHomePage() {
  const { service } = useParams();
  const store = storefronts[service];
  const config = serviceConfig[service];
  const firstProduct = store.products[0];
  const featuredProducts = store.products.slice(0, 4);
  const popularProducts = store.products.slice(4, 8);
  const recommendedProducts = store.products.slice(-4);

  return (
    <div className={`store-home page-container theme-${service}`}>
      <section className="store-hero">
        <div className="store-hero-copy">
          <span className="hero-kicker"><span className="hero-kicker-dot"></span>{store.eyebrow}</span>
          <h1>{store.headline}</h1>
          <p>{store.description}</p>
          <div className="hero-pills">
            <span>✦ {store.heroNote}</span>
            <span>◷ Sample estimate · {config.deliveryEta}</span>
          </div>
          <Link className="button button-light" to={`/${service}/category/${store.categories[0].slug}`}>Explore the edit <span aria-hidden="true">→</span></Link>
        </div>
        <div className="store-hero-art">
          <ProductImage
            className="hero-product-image"
            src={firstProduct.image}
            alt={firstProduct.meta.imageKind === "representative" ? `${firstProduct.name}, representative photo` : firstProduct.name}
          />
        </div>
      </section>

      {service === "food" ? (
        <FoodMenuStrip service={service} />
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
        <div><span className="eyebrow">The SmartCart edit</span><h2>{store.name}, with a little more heart.</h2><p>{store.description}</p></div>
        <Link className="button button-outline" to={`/${service}/search`}>Find your next favourite <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}

export default ServiceHomePage;