import { Link } from "react-router-dom";
import "./HeroSection.css";

function DashboardPreview() {
  return (
    <div className="hero-dashboard" aria-label="Illustrative VetCare dashboard preview">
      <div className="hero-dashboard-top">
        <span className="hero-window-dots"><i /><i /><i /></span>
        <span className="hero-dashboard-name">VetCare / Overview</span>
        <span className="hero-dashboard-user">A</span>
      </div>
      <div className="hero-dashboard-content">
        <div className="hero-dashboard-greeting"><span>YOUR SHOP, IN VIEW</span><b>Good morning, Alex</b></div>
        <div className="hero-dashboard-stats">
          <div><span>PRODUCTS</span><b>128</b><small>Across your catalogue</small></div>
          <div><span>LOW STOCK</span><b className="hero-stat-flag">06 <i /></b><small>Items to review</small></div>
          <div><span>SUPPLIERS</span><b>12</b><small>In your records</small></div>
        </div>
        <div className="hero-dashboard-list">
          <div className="hero-dashboard-list-head"><span>STOCK TO CHECK</span><span>LEVEL</span></div>
          <div className="hero-dashboard-row"><span className="hero-product-thumb thumb-one">Rx</span><span><b>Canine care</b><small>Medicine / 24 units</small></span><i className="stock-meter stock-good" /><span>In stock</span></div>
          <div className="hero-dashboard-row"><span className="hero-product-thumb thumb-two">Fd</span><span><b>Daily nutrition</b><small>Feed / 4 bags</small></span><i className="stock-meter stock-low" /><span>Review</span></div>
        </div>
      </div>
      <p className="hero-preview-note">Illustrative workspace / sample records</p>
    </div>
  );
}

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
      <div className="hero-bottomline"><span>PRODUCTS</span><i /><span>INVENTORY</span><i /><span>SUPPLIERS</span><i /><span>STOCK HISTORY</span><a href="#platform">A clearer view of the day <b className="hero-down-arrow" aria-hidden="true" /></a></div>
    </section>
  );
}
