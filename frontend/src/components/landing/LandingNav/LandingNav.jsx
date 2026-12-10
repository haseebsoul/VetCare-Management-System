import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./LandingNav.css";

const links = [
  { label: "Home", href: "#welcome-top" },
  { label: "Features", href: "#platform" },
  { label: "Products", href: "#products" },
  { label: "Inventory", href: "#inventory" },
  { label: "About", href: "#about" }
];

export default function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateNav = () => setScrolled(window.scrollY > 24);
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    return () => window.removeEventListener("scroll", updateNav);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={"landing-nav" + (scrolled ? " is-scrolled" : "")}>
      <div className="landing-nav-inner">
        <Link className="landing-brand" to="/welcome" aria-label="VetCare home" onClick={closeMenu}>
          <span className="landing-brand-symbol" aria-hidden="true"><span /></span>
          <span className="landing-brand-word">VetCare<span className="landing-brand-period">.</span></span>
        </Link>

        <nav id="landing-navigation" className={"landing-nav-links" + (menuOpen ? " is-open" : "")} aria-label="Main navigation">
          {links.map(link => <a href={link.href} key={link.label} onClick={closeMenu}>{link.label}</a>)}
          <Link className="landing-mobile-login" to="/login" onClick={closeMenu}>Login</Link>
          <Link className="landing-mobile-start" to="/register" onClick={closeMenu}>Create Shop <span className="landing-arrow" aria-hidden="true" /></Link>
        </nav>

        <div className="landing-nav-actions">
          <Link className="landing-login" to="/login">Login</Link>
          <Link className="landing-nav-cta" to="/register">Create Shop <span className="landing-arrow" aria-hidden="true" /></Link>
        </div>

        <button className={"landing-menu-toggle" + (menuOpen ? " is-open" : "")} style={{ display: "flex" }} type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="landing-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
