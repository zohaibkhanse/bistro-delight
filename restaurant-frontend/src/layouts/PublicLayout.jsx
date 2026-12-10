import { Link, NavLink, Outlet } from "react-router-dom";
import { Instagram, MapPin, Phone } from "lucide-react";

export default function PublicLayout() {
  return (
    <div className="public-shell">
      <header className="public-header">
        <Link to="/" className="brand">
          <span className="brand-mark">B</span>
          <span><strong>Bistro</strong><small>DELIGHT</small></span>
        </Link>
        <nav className="public-nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/menu">Our Menu</NavLink>
          <NavLink to="/about">Our Story</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <Link to="/menu" className="header-cta">Explore menu <span>↗</span></Link>
      </header>

      <main><Outlet /></main>

      <footer className="public-footer">
        <div className="footer-brand">
          <div className="brand brand-light"><span className="brand-mark">B</span><span><strong>Bistro</strong><small>DELIGHT</small></span></div>
          <p>Thoughtful cooking. Honest ingredients. Memorable moments around the table.</p>
        </div>
        <div><h4>Explore</h4><Link to="/menu">Our menu</Link><Link to="/about">Our story</Link><Link to="/contact">Contact</Link></div>
        <div><h4>Visit us</h4><p><MapPin size={15}/> Your restaurant address</p><p><Phone size={15}/> +92 300 0000000</p><p><Instagram size={15}/> @bistrodelight</p></div>
        <div className="copyright">© {new Date().getFullYear()} Bistro Delight. All rights reserved.</div>
      </footer>
    </div>
  );
}
