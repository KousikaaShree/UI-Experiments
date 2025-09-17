import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "crud_items_v1";

export default function Crud() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", description: "" });
  const [filter, setFilter] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q));
  }, [items, filter]);

  const resetForm = () => setForm({ id: null, name: "", description: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (form.id == null) {
      const newItem = { id: Date.now(), name: form.name.trim(), description: form.description.trim() };
      setItems((prev) => [newItem, ...prev]);
    } else {
      setItems((prev) => prev.map((it) => (it.id === form.id ? { ...it, name: form.name.trim(), description: form.description.trim() } : it)));
    }
    resetForm();
  };

  const handleEdit = (item) => setForm(item);
  const handleDelete = (id) => setItems((prev) => prev.filter((it) => it.id !== id));

  return (
    <section className="container">
      <h1>CRUD (LocalStorage)</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={styles.input}
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          style={styles.input}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" type="submit">{form.id == null ? "Add" : "Update"}</button>
          {form.id != null && (
            <button type="button" className="btn" onClick={resetForm} style={{ background: '#6b7280' }}>Cancel</button>
          )}
        </div>
      </form>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
        <h2 style={{ margin: 0 }}>Items</h2>
        <input
          placeholder="Search..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ ...styles.input, maxWidth: 240 }}
        />
      </div>

      <div style={styles.list}>
        {filtered.length === 0 ? (
          <p style={{ color: '#666' }}>No items yet.</p>
        ) : (
          filtered.map((it) => (
            <div key={it.id} style={styles.row}>
              <div>
                <div style={styles.title}>{it.name}</div>
                {it.description && <div style={styles.desc}>{it.description}</div>}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn" onClick={() => handleEdit(it)}>Edit</button>
                <button className="btn" onClick={() => handleDelete(it.id)} style={{ background: '#dc2626' }}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

const styles = {
  form: { display: 'grid', gap: 8, maxWidth: 520, marginTop: 8 },
  input: { padding: 10, borderRadius: 8, border: '1px solid #ddd' },
  list: { marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 },
  row: { background: '#fff', border: '1px solid #ececec', borderRadius: 8, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  title: { fontWeight: 700 },
  desc: { color: '#666', marginTop: 4 }
};


