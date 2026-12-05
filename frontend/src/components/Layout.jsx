import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import "./Layout.css";

function readAccount() {
  try {
    const account = JSON.parse(localStorage.getItem("vetcareUser") || "null");
    return account && typeof account === "object" ? account : null;
  } catch {
    return null;
  }
}

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [account] = useState(readAccount);
  const navigate = useNavigate();

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const closeOnEscape = event => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [sidebarOpen]);

  function logout() {
    localStorage.removeItem("vetcareToken");
    localStorage.removeItem("vetcareUser");
    setSidebarOpen(false);
    navigate("/login", { replace: true });
  }

  return (
    <div className={`app-shell${sidebarOpen ? " sidebar-is-open" : ""}`}>
      {sidebarOpen && (
        <button
          className="app-sidebar-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <Sidebar
        account={account}
        isOpen={sidebarOpen}
        onNavigate={() => setSidebarOpen(false)}
        onLogout={logout}
      />
      <div className="app-main">
        <Navbar
          account={account}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(open => !open)}
        />
        <main className="content app-content"><Outlet /></main>
        <footer className="app-footer">VetCare <span aria-hidden="true">/</span> Shop management</footer>
      </div>
    </div>
  );
}
