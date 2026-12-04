import { NavLink } from "react-router-dom";

const links = [
  ["Dashboard", "/", "⌂"],
  ["Products", "/products", "▦"],
  ["Medicines", "/medicines", "✚"],
  ["Animal Feed", "/animal-feed", "◈"],
  ["Inventory", "/inventory", "▤"],
  ["Stock Batches", "/stock-batches", "▣"],
  ["Stock History", "/stock-history", "↗"],
  ["Suppliers", "/suppliers", "♧"],
  ["Sales", "/sales", "＄"],
  ["Reports", "/reports", "▥"]
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">+</span><div><strong>VetCare</strong><small>SHOP MANAGEMENT</small></div></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{links.map(([label, path, icon]) => <NavLink key={path} to={path} end={path === "/"} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}><span className="nav-icon">{icon}</span>{label}</NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="admin-avatar">A</div><div><strong>Administrator</strong><small>Shop Admin</small></div></div>
    </aside>
  );
}
