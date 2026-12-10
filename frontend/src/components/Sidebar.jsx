import { Link, NavLink } from "react-router-dom";
import "./Sidebar.css";

const groups = [
  {
    label: "OVERVIEW",
    links: [{ label: "Dashboard", path: "/", icon: "dashboard" }]
  },
  {
    label: "CATALOGUE",
    links: [
      { label: "Products", path: "/products", icon: "products" },
      { label: "Medicines", path: "/medicines", icon: "medicine" },
      { label: "Animal Feed", path: "/animal-feed", icon: "feed" }
    ]
  },
  {
    label: "STOCK CONTROL",
    links: [
      { label: "Inventory", path: "/inventory", icon: "inventory" },
      { label: "Stock Batches", path: "/stock-batches", icon: "batches" },
      { label: "Stock History", path: "/stock-history", icon: "history" }
    ]
  },
  {
    label: "OPERATIONS",
    links: [
      { label: "Suppliers", path: "/suppliers", icon: "suppliers" },
      { label: "Sales", path: "/sales", icon: "sales" },
      { label: "Reports", path: "/reports", icon: "reports" }
    ]
  },
  {
    label: "ACCOUNT",
    links: [{ label: "Shop & team settings", path: "/settings", icon: "settings" }]
  }
];

function SidebarIcon({ name }) {
  const common = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.65 };
  const glyphs = {
    dashboard: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
    products: <><path d="m4 7 8-4 8 4-8 4-8-4Z" /><path d="m4 7 8 4v10l-8-4V7Zm16 0-8 4v10l8-4V7Z" /></>,
    medicine: <><path d="M8.2 3.7a4.5 4.5 0 0 1 6.4 0l5.7 5.7a4.5 4.5 0 0 1-6.4 6.4l-5.7-5.7a4.5 4.5 0 0 1 0-6.4Z" /><path d="m9.5 13.5 4.9-4.9" /><path d="m5.2 14.8-1.5 1.5a3.2 3.2 0 0 0 4.5 4.5l1.5-1.5" /></>,
    feed: <><path d="M19.5 4.5c-8.3 0-14 3.6-14 9.4a5.6 5.6 0 0 0 5.7 5.6c5.2 0 8.3-5.6 8.3-15Z" /><path d="M4 21c2.6-5.5 6.7-8.9 12-11" /><path d="M8 16c-.1-2.1-.7-3.6-2-5" /></>,
    inventory: <><path d="m4 6 8-3 8 3-8 3-8-3Z" /><path d="m4 6 8 3v5l-8-3V6Zm16 0-8 3v5l8-3V6Z" /><path d="m4 14 8 3 8-3" /><path d="m4 14 8 3v4l-8-3v-4Zm16 0-8 3v4l8-3v-4Z" /></>,
    batches: <><path d="M7 4.5h10a2 2 0 0 1 2 2v14H5v-14a2 2 0 0 1 2-2Z" /><path d="M9 3.5h6v3H9zM8.5 11h7M8.5 15h7M8.5 18h4" /></>,
    history: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /><path d="M4.5 5.5 3.5 9l3.6-.3" /></>,
    suppliers: <><circle cx="9" cy="8" r="3.2" /><path d="M3.5 20v-1.3a5.5 5.5 0 0 1 11 0V20h-11Z" /><path d="M16 5.3a3.2 3.2 0 0 1 0 6.1M17.5 14.4a4.8 4.8 0 0 1 3 4.3V20h-3" /></>,
    sales: <><path d="M6 3.5h12v17l-2.2-1.4-1.8 1.4-2-1.4-2 1.4-1.8-1.4L6 20.5v-17Z" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
    reports: <><path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7" /><path d="M3 20.5h18" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 1.3v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-1.3l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-1.3-3H3.3a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 1.3-3l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-1.3v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 1.3l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 1.3 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-1.3 3Z" /></>,
    logout: <><path d="M10 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H10" /><path d="M14 16l4-4-4-4M18 12H9" /></>
  };

  return <svg className="app-sidebar-icon" viewBox="0 0 24 24" aria-hidden="true" {...common}>{glyphs[name]}</svg>;
}

function AccountGlyph() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.25" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></svg>;
}

export default function Sidebar({ account, isOpen, onNavigate, onLogout }) {
  const accountName = account?.name || account?.email || "Account";

  return (
    <aside className={`app-sidebar${isOpen ? " is-open" : ""}`} aria-label="VetCare navigation" id="app-sidebar">
      <Link className="app-sidebar-brand" to="/" onClick={onNavigate} aria-label="VetCare dashboard">
        <span className="app-brand-mark" aria-hidden="true"><span /></span>
        <span className="app-brand-name">VetCare<span>.</span><small>SHOP MANAGEMENT</small></span>
      </Link>

      <nav className="app-sidebar-nav" aria-label="Workspace">
        {groups.map(group => (
          <div className="app-sidebar-group" key={group.label}>
            <p className="app-sidebar-group-label">{group.label}</p>
            {group.links.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={onNavigate}
                className={({ isActive }) => `app-sidebar-link${isActive ? " is-active" : ""}`}
              >
                <SidebarIcon name={link.icon} />
                <span>{link.label}</span>
                <span className="app-sidebar-active-mark" aria-hidden="true" />
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="app-sidebar-bottom">
        <div className="app-sidebar-account">
          <span className="app-account-avatar"><AccountGlyph /></span>
          <span className="app-account-copy"><strong>{accountName}</strong>{account?.name && account?.email && <small>{account.email}</small>{account?.role && <small className="app-account-role">{account.role}</small>}}</span>
        </div>
        <button className="app-sidebar-logout" type="button" onClick={onLogout}>
          <SidebarIcon name="logout" />
          <span>Log out</span>
        </button>
        <p className="app-sidebar-footnote">VetCare workspace</p>
      </div>
    </aside>
  );
}
