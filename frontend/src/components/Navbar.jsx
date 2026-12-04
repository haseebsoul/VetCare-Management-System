import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  function logout() {
    localStorage.removeItem("vetcare-demo-auth");
    navigate("/login");
  }
  return <header className="topbar"><div><span className="topbar-kicker">VETERINARY SHOP</span><strong>Management workspace</strong></div><div className="topbar-actions"><span className="status-dot">●</span><span className="admin-name">Admin</span><button className="button button-light button-small" onClick={logout}>Log out</button></div></header>;
}
