import { Link } from "react-router-dom";
import storefronts from "../../data/storefronts";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand" to="/">
            <span className="brand-mark">s</span>
            <span>smartcart<span className="brand-period">.</span></span>
          </Link>
          <p>Good finds. Good feeling.<br />A little something for every part of your day.</p>
        </div>
        <nav aria-label="Explore storefronts" className="footer-links">
          <span className="footer-heading">Explore</span>
          {Object.entries(storefronts).map(([key, store]) => (
            <Link key={key} to={`/${key}`}>{store.name}</Link>
          ))}
        </nav>
        <div className="footer-note">
          <span className="footer-heading">A demo, made for you</span>
          <p>Listings, variants, prices, and availability are sample data unless linked to Open Food Facts. Landing-page Unsplash photos are illustrative; product photos are matched to their listings. If a photo fails to load, SmartCart shows a neutral placeholder. Orders and payments are demo-only.</p>
          <p><a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a> · <a href="https://world.openfoodfacts.org/product/3017620422003/nutella" target="_blank" rel="noreferrer">Nutella data and image: Open Food Facts</a> (ODbL / CC BY-SA 3.0)</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 SmartCart Studio</span>
        <span>Thoughtful shopping, all in one place.</span>
      </div>
    </footer>
  );
}

export default Footer;
