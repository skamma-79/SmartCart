import { Link } from "react-router-dom";
import storefronts from "../data/storefronts";
import ProductImage from "../components/common/ProductImage";

export function PageIntro({ eyebrow, title, description, compact = false }) {
  const Heading = compact ? "h2" : "h1";

  return (
    <div className={`page-intro${compact ? " page-intro-compact" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, linkTo, linkLabel = "See all" }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      {linkTo && <Link className="text-link" to={linkTo}>{linkLabel} <span aria-hidden="true">→</span></Link>}
    </div>
  );
}

export function CategoryTiles({ service, categories }) {
  return (
    <div className="category-grid">
      {categories.map((category, index) => (
        <Link className="category-tile" key={category.slug} to={`/${service}/category/${category.slug}`}>
          <span className={`category-icon category-tone-${index % 4}`} aria-hidden="true">{category.icon}</span>
          <span className="category-name">{category.name}</span>
          <span className="category-arrow" aria-hidden="true">↗</span>
        </Link>
      ))}
    </div>
  );
}

export function BenefitsStrip({ benefits, deliveryEta }) {
  const icons = ["✦", "↗", "♡"];
  return (
    <div className="benefits-strip">
      {benefits.map((benefit, index) => (
        <div className="benefit-item" key={benefit}>
          <span className="benefit-icon" aria-hidden="true">{icons[index % icons.length]}</span>
          <span><strong>{benefit}</strong><small>{index === 0 ? `Typical delivery ${deliveryEta}` : "A little joy, every day"}</small></span>
        </div>
      ))}
    </div>
  );
}

export function StorefrontCard({ service }) {
  const store = storefronts[service];
  const productImage = store.products.find((product) => product.image);

  return (
    <Link className={`storefront-card storefront-card-${service}`} to={`/${service}`}>
      <div className="storefront-card-art" aria-hidden="true">
        {productImage && <ProductImage className="storefront-card-photo" src={productImage.image} />}
      </div>
      <div className="storefront-card-copy">
        <span className="eyebrow">{store.eyebrow}</span>
        <h2>{store.name}</h2>
        <p>{store.description}</p>
        <span className="storefront-card-link">Explore store <b aria-hidden="true">↗</b></span>
      </div>
    </Link>
  );
}