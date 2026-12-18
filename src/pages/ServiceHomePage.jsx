import { Link, useParams } from "react-router-dom";
import storefronts from "../data/storefronts";
import serviceConfig from "../config/serviceConfig";
import ProductGrid from "../components/product/ProductGrid";
import ProductImage from "../components/common/ProductImage";
import { BenefitsStrip, CategoryTiles, SectionHeading } from "./PageParts";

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