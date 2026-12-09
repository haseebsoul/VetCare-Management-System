import { Link } from "react-router-dom";
import "./HeroSection.css";

const capabilities = [
  { title: "Product catalogue", copy: "Organize medicines, animal feed, and shop essentials in one place." },
  { title: "Batch-level inventory", copy: "Track received quantities, remaining stock, and expiry details." },
  { title: "Supplier records", copy: "Keep supplier information connected to the stock you receive." },
  { title: "Sales and reports", copy: "Record shop sales and review the information already in your system." }
];

export default function HeroSection() {
  return (
    <section className="hero-section" id="welcome-top" aria-labelledby="welcome-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span className="hero-eyebrow-line" />THE VETERINARY SHOP, IN GOOD ORDER</p>
          <h1 id="welcome-title">Better stock.<br />More room<br />for <em>care.</em></h1>
          <p className="hero-description">VetCare brings your products, suppliers, and everyday stock records into one clear place, so you can spend less time searching and more time looking after the work that matters.</p>
          <div className="hero-actions">
            <Link className="hero-primary-cta" to="/login">Get Started <span className="hero-arrow" aria-hidden="true" /></Link>
            <a className="hero-secondary-cta" href="#platform"><span className="hero-play-icon" aria-hidden="true" /> Explore VetCare</a>
          </div>
          <p className="hero-assurance"><span />Built for the people behind animal care</p>
        </div>

        <div className="hero-visual">
          <img className="hero-photo" src="/assets/images/hero-vetcare.jpg" alt="A veterinarian gently examining a dog in a clinic" />
          <div className="hero-photo-shade" />
          <div className="hero-photo-caption"><span>CARE, WITHOUT THE CLUTTER</span><b>A calmer way to run the shop behind it.</b></div>
          <div className="hero-live-note"><span className="hero-live-mark">V</span><span><b>VetCare workspace</b><small>Products / suppliers / stock</small></span><i className="hero-arrow" aria-hidden="true" /></div>
          <DashboardPreview />
        </div>
      </div>
      <div className="hero-capability-grid" aria-label="What VetCare helps you manage">
        {capabilities.map((item, index) => (
          <article className="hero-capability" key={item.title}>
            <span className="hero-capability-index">0{index + 1}</span>
            <h2>{item.title}</h2>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
      <div className="hero-bottomline"><span>PRODUCTS</span><i /><span>INVENTORY</span><i /><span>SUPPLIERS</span><i /><span>STOCK HISTORY</span><a href="#platform">A clearer view of the day <b className="hero-down-arrow" aria-hidden="true" /></a></div>
    </section>
  );
}
