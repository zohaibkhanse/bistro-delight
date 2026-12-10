import { useEffect, useMemo, useState } from "react";
import { api } from "../../api";
import { Utensils, RefreshCw } from "lucide-react";

const money = (value) => `Rs. ${Number(value).toLocaleString("en-PK")}`;

export default function MenuPage() {
  const [menus, setMenus] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true); setError("");
    try {
      const result = await api.publicMenus();
      setMenus(result.data || []);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);
  const categories = useMemo(() => ["All", ...new Set(menus.map((item) => item.category))], [menus]);
  const visible = category === "All" ? menus : menus.filter((item) => item.category === category);

  return (
    <section className="menu-page section-wrap">
      <div className="page-heading"><span className="section-kicker">FRESH FROM OUR KITCHEN</span><h1>A menu made<br/><em>for moments.</em></h1><p>Explore dishes prepared with care. Our menu changes with what is fresh and in season.</p></div>
      <div className="menu-toolbar"><div className="category-tabs">{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div><span>{menus.length} dishes</span></div>
      {loading ? <div className="empty-state"><RefreshCw className="spin"/> Loading our menu…</div> : error ? <div className="empty-state error-state">{error}<button className="button button-dark" onClick={load}>Try again</button></div> : visible.length === 0 ? <div className="empty-state"><Utensils/> Our kitchen is preparing the menu. Please check back soon.</div> :
        <div className="food-grid">{visible.map((item, index) => <article className="food-card" key={item._id || item.id}><div className="food-image" style={{backgroundImage: item.imageUrl ? `url("${item.imageUrl}")` : `url("https://images.unsplash.com/photo-${["1546069901-ba9599a7e63c","1547592180-85f173990554","1555939594-58d7cb561ad1","1565299624946-b28f40a0ae38"][index % 4]}?auto=format&fit=crop&w=900&q=85")`}}><span>{item.category}</span></div><div className="food-info"><div><h3>{item.name}</h3><strong>{money(item.price)}</strong></div><p>{item.description || "Freshly prepared by our kitchen with carefully selected ingredients."}</p></div></article>)}</div>
      }
    </section>
  );
}
