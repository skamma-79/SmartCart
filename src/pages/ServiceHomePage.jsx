import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import storefronts from "../data/storefronts";
import serviceConfig from "../config/serviceConfig";
import ProductGrid from "../components/product/ProductGrid";
import ProductImage from "../components/common/ProductImage";
import { BenefitsStrip, CategoryTiles, SectionHeading } from "./PageParts";

// Food menu categories shown in the "What's on your mind?" strip
const FOOD_MENU_ITEMS = [
  { label: "Dessert",      image: "/images/catalog/food-dessert.webp",   slug: "bakery-desserts" },
  { label: "Bakery",       image: "/images/catalog/food-bakery.webp",    slug: "bakery-desserts" },
  { label: "Biryani",      image: "/images/catalog/food-rice.webp",      slug: "indian-meals-thalis" },
  { label: "South Indian", image: "/images/catalog/food-dish.webp",      slug: "indian-meals-thalis" },
  { label: "Rolls",        image: "/images/catalog/food-noodles.webp",   slug: "fast-food" },
  { label: "Pizza",        image: "/images/catalog/food-pizza.webp",     slug: "fast-food" },
  { label: "Burgers",      image: "/images/catalog/food-burger.webp",    slug: "fast-food" },
  { label: "Chinese",      image: "/images/catalog/food-dumplings.webp", slug: "chinese-street-food" },
  { label: "Salad",        image: "/images/catalog/food-salad.webp",     slug: "indian-meals-thalis" },
  { label: "Fries",        image: "/images/catalog/food-fries.webp",     slug: "fast-food" },
];

function FoodMenuStrip({ service }) {
  const scrollRef = useRef(null);

  function scroll(direction) {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: direction * 320, behavior: "smooth" });
  }

  return (
    <div className="food-menu-strip-wrapper">
      <div className="food-menu-strip-header">
        <h2 className="food-menu-strip-title">What&rsquo;s on your mind?</h2>
        <div className="food-menu-strip-nav">
          <button
            className="food-menu-nav-btn"
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Scroll left"
          >
            ←
          </button>
          <button
            className="food-menu-nav-btn"
            type="button"
            onClick={() => scroll(1)}
            aria-label="Scroll right"
          >
            →
          </button>
        </div>
      </div>
      <div className="food-menu-strip-track" ref={scrollRef}>
        {FOOD_MENU_ITEMS.map((item) => (
          <Link
            key={item.label}
            className="food-menu-item"
            to={`/${service}/category/${item.slug}`}
          >
            <div className="food-menu-plate">
              <img
                src={item.image}
                alt={item.label}
                className="food-menu-img"
                loading="lazy"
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