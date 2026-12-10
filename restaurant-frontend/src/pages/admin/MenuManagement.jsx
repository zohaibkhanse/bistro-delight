import { useEffect, useState } from "react";
import { Plus, Search, Pencil, Trash2, Eye, EyeOff, X, RefreshCw } from "lucide-react";
import { api } from "../../api";

const blank = { name: "", description: "", price: "", category: "Main Course", imageUrl: "", available: true };

export default function MenuManagement() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blank);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true); setError("");
    try { const result = await api.adminMenus(); setMenus(result.data || []); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(blank); setModal(true); };
  const openEdit = (item) => {
    setEditing(item._id);
    setForm({ name: item.name || "", description: item.description || "", price: item.price, category: item.category || "Main Course", imageUrl: item.imageUrl || "", available: Boolean(item.available) });
    setModal(true);
  };
  const updateField = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };
  const save = async (event) => {
    event.preventDefault(); setSaving(true); setError(""); setNotice("");
    const payload = { ...form, price: Number(form.price) };
    try {
      if (editing) await api.updateMenu(editing, payload);
      else await api.createMenu(payload);
      setModal(false); setNotice(editing ? "Menu item updated." : "Menu item created.");
      await load();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };
  const remove = async (item) => {
    if (!window.confirm(`Delete "${item.name}" permanently?`)) return;
    setError(""); setNotice("");
    try { await api.deleteMenu(item._id); setNotice("Menu item deleted."); await load(); }
    catch (err) { setError(err.message); }
  };
  const toggleAvailability = async (item) => {
    try { await api.updateMenu(item._id, { available: !item.available }); await load(); }
    catch (err) { setError(err.message); }
  };

  const filtered = menus.filter((item) => `${item.name} ${item.category}`.toLowerCase().includes(search.toLowerCase()));

  return <div className="admin-page">
    <div className="page-title-row"><div><span className="section-kicker">CATALOGUE</span><h2>Menu management</h2><p>Create, update and control the dishes your customers see.</p></div><button className="button button-dark" onClick={openNew}><Plus size={17}/> Add menu item</button></div>
    {error && <div className="form-error">{error}</div>}{notice && <div className="form-success">{notice}</div>}
    <div className="admin-card">
      <div className="table-toolbar"><div className="search-box"><Search/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search dishes or categories…"/></div><span>{menus.length} total items</span></div>
      {loading ? <div className="empty-state"><RefreshCw className="spin"/> Loading menu items…</div> : filtered.length === 0 ? <div className="empty-state">No matching menu items found.</div> :
        <div className="admin-table-wrap"><table><thead><tr><th>MENU ITEM</th><th>CATEGORY</th><th>PRICE</th><th>VISIBILITY</th><th>ACTIONS</th></tr></thead><tbody>
          {filtered.map((item) => <tr key={item._id}><td><div className="table-dish"><div className="table-thumb" style={{backgroundImage: item.imageUrl ? `url("${item.imageUrl}")` : "linear-gradient(135deg,#eee5d8,#c6ad8d)"}}/><div><b>{item.name}</b><small>{item.description || "No description"}</small></div></div></td><td>{item.category}</td><td>Rs. {Number(item.price).toLocaleString("en-PK")}</td><td><button className={`status-toggle ${item.available ? "is-on" : ""}`} onClick={() => toggleAvailability(item)}>{item.available ? <><Eye size={14}/> Visible</> : <><EyeOff size={14}/> Hidden</>}</button></td><td><div className="row-actions"><button title="Edit" onClick={() => openEdit(item)}><Pencil size={16}/></button><button title="Delete" className="delete-action" onClick={() => remove(item)}><Trash2 size={16}/></button></div></td></tr>)}
        </tbody></table></div>}
    </div>

    {modal && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setModal(false); }}>
      <div className="menu-modal"><div className="modal-heading"><div><span className="section-kicker">{editing ? "UPDATE DISH" : "NEW DISH"}</span><h3>{editing ? "Edit menu item" : "Add a menu item"}</h3></div><button className="icon-button" onClick={() => setModal(false)}><X/></button></div>
        <form onSubmit={save} className="menu-form">
          <label>Dish name<input name="name" value={form.name} onChange={updateField} placeholder="e.g. Grilled chicken" required maxLength="100"/></label>
          <label>Description<textarea name="description" value={form.description} onChange={updateField} placeholder="Tell customers what makes this dish special…" rows="3" maxLength="500"/></label>
          <div className="form-two"><label>Price (PKR)<input name="price" type="number" min="0" step="1" value={form.price} onChange={updateField} placeholder="1200" required/></label><label>Category<select name="category" value={form.category} onChange={updateField}><option>Starters</option><option>Main Course</option><option>Burgers</option><option>Pizza</option><option>Pasta</option><option>Desserts</option><option>Beverages</option><option>Other</option></select></label></div>
          <label>Image URL (optional)<input name="imageUrl" type="url" value={form.imageUrl} onChange={updateField} placeholder="https://…"/></label>
          <label className="checkbox-label"><input type="checkbox" name="available" checked={form.available} onChange={updateField}/> Show this item on the customer menu</label>
          <div className="modal-actions"><button type="button" className="button button-outline" onClick={() => setModal(false)}>Cancel</button><button className="button button-dark" disabled={saving}>{saving ? "Saving…" : editing ? "Save changes" : "Create menu item"}</button></div>
        </form>
      </div>
    </div>}
  </div>;
}
