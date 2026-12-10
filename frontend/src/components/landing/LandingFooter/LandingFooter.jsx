import { Link } from "react-router-dom";
import "./LandingFooter.css";

export default function LandingFooter() {
  return (
    <footer className="landing-footer" id="about">
      <div className="landing-footer-main">
        <div className="landing-footer-brand-block">
          <Link className="landing-footer-brand" to="/welcome">
            <span className="landing-brand-symbol" aria-hidden="true"><span /></span>
            <span>VetCare<span className="landing-brand-period">.</span></span>
          </Link>
          <p>A clearer way to manage the products, people, and stock behind veterinary care.</p>
        </div>
        <nav className="landing-footer-column" aria-label="Footer navigation">
          <h2>Explore</h2>
          <a href="#welcome-top">Home</a>
          <a href="#platform">Features</a>
          <a href="#operations">About VetCare</a>
        </nav>
        <nav className="landing-footer-column" aria-label="Product links">
          <h2>Workspace</h2>
          <a href="#products">Products</a>
          <a href="#inventory">Inventory</a>
          <a href="#batches">Stock history</a>
        </nav>
        <div className="landing-footer-access">
          <h2>Your workspace</h2>
          <p>Create a private workspace for your veterinary business.</p>
          <Link to="/login">Login <span className="landing-arrow" aria-hidden="true" /></Link>
          <Link className="footer-start-button" to="/register">Create a shop <span className="landing-arrow" aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="landing-footer-bottom"><span>© {new Date().getFullYear()} VetCare</span><span>Made for the people behind animal care.</span><a href="#welcome-top">Back to top</a></div>
    </footer>
  );
}
