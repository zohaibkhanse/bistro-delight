import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import Home from "./pages/public/Home";
import MenuPage from "./pages/public/MenuPage";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";
import Login from "./pages/admin/Login";
import Overview from "./pages/admin/Overview";
import MenuManagement from "./pages/admin/MenuManagement";

function ProtectedAdmin() {
  const { admin, checking } = useAuth();
  if (checking) return <div className="screen-loader">Checking admin session…</div>;
  return admin ? <AdminLayout /> : <Navigate to="/dashboard/admin" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      <Route path="/dashboard/admin" element={<Login />} />
      <Route path="/dashboard/admin" element={<ProtectedAdmin />}>
        <Route path="overview" element={<Overview />} />
        <Route path="menus" element={<MenuManagement />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
