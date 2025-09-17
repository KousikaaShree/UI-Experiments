import React, { useState } from "react";

export default function AddItem() {
  const [form, setForm] = useState({ name: "", quantity: "", description: "" });
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim()) return setError("Name is required");
    const qty = Number(form.quantity);
    if (!form.quantity || isNaN(qty) || qty <= 0 || !Number.isFinite(qty)) {
      return setError("Quantity must be a positive number");
    }

    const newItem = {
      id: Date.now(),
      name: form.name.trim(),
      quantity: qty,
      description: form.description.trim(),
    };
    setItems((prev) => [newItem, ...prev]);
    setForm({ name: "", quantity: "", description: "" });
  };

  return (
    <section style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add Item (Experiment 6)</h2>
        <p style={styles.subtitle}>Form with name, description, and quantity</p>

        <form onSubmit={handleAdd} style={styles.form}>
          <div style={styles.row}>
            <input
              name="name"
              placeholder="Item name"
              value={form.name}
              onChange={handleChange}
              style={styles.input}
            />
            <input
              name="quantity"
              type="number"
              placeholder="Quantity"
              value={form.quantity}
              onChange={handleChange}
              style={styles.input}
            />
          </div>
          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            style={{ ...styles.input, height: 80, resize: "vertical" }}
          />
          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={styles.button}>Add Item</button>
        </form>

        <div style={styles.list}>
          {items.length === 0 ? (
            <p style={{ color: "#666" }}>No items yet. Add your first one!</p>
          ) : (
            items.map((it) => (
              <div key={it.id} style={styles.item}>
                <div>
                  <div style={styles.itemTitle}>{it.name} <span style={styles.qty}>× {it.quantity}</span></div>
                  {it.description && (
                    <div style={styles.itemDesc}>{it.description}</div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: 720,
    background: "#fff",
    borderRadius: 12,
    padding: 20,
    boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
  },
  title: {
    margin: 0,
    fontSize: 24,
    color: "#111827",
  },
  subtitle: {
    marginTop: 6,
    color: "#6b7280",
    fontSize: 14,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    marginTop: 16,
  },
  row: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: 12,
  },
  input: {
    padding: 10,
    borderRadius: 8,
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: 14,
  },
  button: {
    alignSelf: "flex-start",
    padding: "10px 16px",
    background: "#111",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: "600",
  },
  error: {
    color: "#b91c1c",
    background: "#fee2e2",
    border: "1px solid #fecaca",
    padding: "8px 10px",
    borderRadius: 6,
    fontSize: 13,
  },
  list: {
    marginTop: 20,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  item: {
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    padding: 12,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    background: "#fafafa",
  },
  itemTitle: {
    fontWeight: 700,
    color: "#111827",
  },
  qty: {
    marginLeft: 8,
    color: "#2563eb",
    fontWeight: 600,
  },
  itemDesc: {
    marginTop: 4,
    color: "#374151",
    fontSize: 14,
  },
};


