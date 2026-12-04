import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout() {
  return <div className="app-shell"><Sidebar /><div className="main-area"><Navbar /><main className="content"><Outlet /></main><footer className="footer">VetCare Shop Management · Frontend prototype</footer></div></div>;
}
