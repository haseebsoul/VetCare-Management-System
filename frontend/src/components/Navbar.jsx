import { useLocation } from "react-router-dom";
import "./Navbar.css";

const pageNames = {
  "/": "Dashboard",
  "/products": "Products",
  "/medicines": "Medicines",
  "/animal-feed": "Animal Feed",
  "/inventory": "Inventory",
  "/stock-batches": "Stock Batches",
  "/stock-history": "Stock History",
  "/suppliers": "Suppliers",
  "/sales": "Sales",
  "/reports": "Reports"
};

function AccountGlyph() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.25" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></svg>;
}

function getInitials(name = "") {
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0].toUpperCase()).join("");
}

export default function Navbar({ account, sidebarOpen, onToggleSidebar }) {
  const location = useLocation();
  const currentPage = pageNames[location.pathname] || "Shop workspace";
  const displayName = account?.name || account?.email || "Account";
  const initials = getInitials(account?.name || "") || account?.email?.[0]?.toUpperCase();

  return (
    <header className="app-navbar">
      <div className="app-navbar-context">
        <button
          className={`app-sidebar-toggle${sidebarOpen ? " is-open" : ""}`}
          type="button"
          aria-label={sidebarOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={Boolean(sidebarOpen)}
          aria-controls="app-sidebar"
          onClick={onToggleSidebar}
        >
          <span /><span /><span />
        </button>
        <div className="app-navbar-title">
          <span className="app-navbar-kicker">SHOP WORKSPACE</span>
          <h1>{currentPage}</h1>
        </div>
      </div>

      <div className="app-navbar-account" aria-label="Signed-in account">
        <span className="app-navbar-avatar">{initials || <AccountGlyph />}</span>
        <span className="app-navbar-account-copy">
          <strong>{displayName}</strong>
          {account?.name && account?.email && <small>{account.email}</small>}
        </span>
      </div>
    </header>
  );
}
