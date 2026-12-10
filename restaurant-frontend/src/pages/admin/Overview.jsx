import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Utensils, Eye, EyeOff, ArrowUpRight, Plus, RefreshCw } from "lucide-react";
import { api } from "../../api";

export default function Overview() {
  const [menus, setMenus] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.adminMenus().then((result) => setMenus(result.data || []))
      .catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);

  const available = menus.filter((item) => item.available).length;
  const unavailable = menus.length - available;

  return <div className="admin-page">
    <div className="page-title-row"><div><span className="section-kicker">OVERVIEW</span><h2>Good day, chef.</h2><p>Here's what's happening with your menu today.</p></div><Link to="/dashboard/admin/menus" className="button button-dark"><Plus size={17}/> Manage menu</Link></div>
    {error && <div className="form-error">{error}</div>}
    <div className="stats-grid">
      <article className="stat-card"><span className="stat-icon"><Utensils/></span><small>TOTAL MENU ITEMS</small><strong>{loading ? "—" : menus.length}</strong><span>All dishes in your catalogue</span></article>
      <article className="stat-card"><span className="stat-icon green"><Eye/></span><small>AVAILABLE NOW</small><strong>{loading ? "—" : available}</strong><span>Visible to your customers</span></article>
      <article className="stat-card"><span className="stat-icon amber"><EyeOff/></span><small>HIDDEN ITEMS</small><strong>{loading ? "—" : unavailable}</strong><span>Not shown on public menu</span></article>
    </div>
    <div className="admin-card recent-card"><div className="card-heading"><div><h3>Recently updated dishes</h3><p>Your latest menu items</p></div><Link to="/dashboard/admin/menus">View all <ArrowUpRight size={15}/></Link></div>
      {loading ? <div className="empty-state"><RefreshCw className="spin"/> Loading menu…</div> : menus.length === 0 ? <div className="empty-state">No menu items yet. Add your first dish.</div> :
        <div className="admin-table-wrap"><table><thead><tr><th>Dish</th><th>Category</th><th>Price</th><th>Status</th></tr></thead><tbody>{menus.slice(0,6).map((item) => <tr key={item._id}><td><b>{item.name}</b></td><td>{item.category}</td><td>Rs. {Number(item.price).toLocaleString("en-PK")}</td><td><span className={`status ${item.available ? "status-live" : "status-hidden"}`}>{item.available ? "Available" : "Hidden"}</span></td></tr>)}</tbody></table></div>}
    </div>
  </div>;
}
