import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Utensils, LogOut, ExternalLink, ChefHat } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/dashboard/admin", { replace: true });
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand"><span className="brand-mark">B</span><div><b>Bistro Delight</b><small>ADMIN STUDIO</small></div></div>
        <div className="sidebar-label">WORKSPACE</div>
        <NavLink to="/dashboard/admin/overview"><LayoutDashboard size={18}/> Overview</NavLink>
        <NavLink to="/dashboard/admin/menus"><Utensils size={18}/> Menu management</NavLink>
        <div className="sidebar-bottom">
          <div className="admin-user"><span className="avatar">{admin?.name?.[0] || "A"}</span><div><b>{admin?.name}</b><small>Administrator</small></div></div>
          <button className="sidebar-action" onClick={() => navigate("/")}><ExternalLink size={16}/> View website</button>
          <button className="sidebar-action logout-action" onClick={handleLogout}><LogOut size={16}/> Sign out</button>
        </div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar"><div><span className="eyebrow">BISTRO DELIGHT / MANAGEMENT</span><h1>Restaurant workspace</h1></div><span className="online-pill"><i/> System online</span></header>
        <div className="admin-content"><Outlet /></div>
      </section>
    </div>
  );
}
