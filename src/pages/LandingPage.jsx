import { Link } from "react-router-dom";
import storefronts from "../data/storefronts";
import ProductImage from "../components/common/ProductImage";
import { PageIntro, StorefrontCard } from "./PageParts";

function LandingPage() {
  return (
    <div className="landing-page page-container">
      <section className="landing-hero">
        <div className="landing-hero-copy">
          <span className="eyebrow">One good place for everything</span>
          <h1>Good finds.<br /><em>Good feeling.</em></h1>
          <p>Meals worth sharing, everyday essentials and little upgrades for your life — all in their own happy place.</p>
          <Link className="button button-primary" to="/food">Start exploring <span aria-hidden="true">↗</span></Link>
          <div className="landing-trust"><span>✦ Sample catalogs for your day</span><span>◷ Food, groceries and lifestyle in one place</span></div>
        </div>
        <div className="landing-hero-visual" aria-hidden="true">
          <ProductImage className="landing-photo landing-photo-main" src="/images/food/landing-pizza.webp" />
          <ProductImage className="landing-photo landing-photo-produce" src="/images/quick-commerce/landing-fruit.webp" />
          <ProductImage className="landing-photo landing-photo-style" src="/images/lifestyle/landing-shirt.webp" />
        </div>
      </section>

      <section className="landing-stores">
        <PageIntro eyebrow="Three stores, one easy start" title="What are you in the mood for?" description="Pick a storefront and step into an experience made just for you." compact />
        <div className="storefront-grid">
          {Object.keys(storefronts).map((service) => <StorefrontCard key={service} service={service} />)}
        </div>
      </section>

      <section className="landing-note">
        <span className="landing-note-icon" aria-hidden="true">✷</span>
        <div><strong>Made for all the little moments</strong><p>From a quick bite to a thoughtful find, make your everyday a little brighter.</p></div>
      </section>
    </div>
  );
}

export default LandingPage;
