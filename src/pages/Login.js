import React, { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ name: "", age: "", email: "", gender: "", password: "" });
  const [errors, setErrors] = useState({});
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!form.age.toString().trim()) {
      newErrors.age = "Age is required";
    } else if (Number(form.age) <= 0 || !Number.isFinite(Number(form.age))) {
      newErrors.age = "Enter a valid age";
    }
    if (!form.gender) {
      newErrors.gender = "Select gender";
    }
    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Save user data in context
    setUser({ name: form.name, age: Number(form.age), email: form.email, gender: form.gender });
    navigate("/profile");
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login to E-Shop</h2>
        <p style={styles.subtitle}>Access your profile and explore features</p>

        <form onSubmit={handleLogin} style={styles.form}>
          {/* Name */}
          <div style={styles.inputGroup}>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              style={{
                ...styles.input,
                borderColor: errors.name ? "#ef4444" : "#d1d5db",
              }}
            />
            {errors.name && <span style={styles.error}>{errors.name}</span>}
          </div>

          {/* Age */}
          <div style={styles.inputGroup}>
            <input
              type="number"
              name="age"
              placeholder="Enter your age"
              value={form.age}
              onChange={handleChange}
              style={{
                ...styles.input,
                borderColor: errors.age ? "#ef4444" : "#d1d5db",
              }}
            />
            {errors.age && <span style={styles.error}>{errors.age}</span>}
          </div>

          {/* Email */}
          <div style={styles.inputGroup}>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              style={{
                ...styles.input,
                borderColor: errors.email ? "#ef4444" : "#d1d5db",
              }}
            />
            {errors.email && <span style={styles.error}>{errors.email}</span>}
          </div>

          {/* Password */}
          <div style={styles.inputGroup}>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              style={{
                ...styles.input,
                borderColor: errors.password ? "#ef4444" : "#d1d5db",
              }}
            />
            {errors.password && (
              <span style={styles.error}>{errors.password}</span>
            )}
          </div>

          {/* Gender */}
          <div style={styles.inputGroup}>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              style={{
                ...styles.input,
                borderColor: errors.gender ? "#ef4444" : "#d1d5db",
                background: '#fff'
              }}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && (
              <span style={styles.error}>{errors.gender}</span>
            )}
          </div>

          {/* Submit */}
          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>

        <p style={styles.footerText}>
          Don’t have an account? <a href="/register" style={styles.link}>Register</a>
        </p>
      </div>
    </section>
  );
}

const styles = {
  wrapper: {
    minHeight: "80vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #4f46e5, #6d28d9)",
    padding: "20px",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "40px 30px",
    maxWidth: "420px",
    width: "100%",
    textAlign: "center",
    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
  },
  title: {
    fontSize: "26px",
    marginBottom: "10px",
    color: "#111827",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: "14px",
    marginBottom: "20px",
    color: "#6b7280",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "16px",
    width: "100%",
    outline: "none",
    transition: "0.2s",
  },
  error: {
    fontSize: "12px",
    color: "#ef4444",
    marginTop: "4px",
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(135deg, #4f46e5, #6d28d9)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },
  footerText: {
    marginTop: "20px",
    fontSize: "14px",
    color: "#374151",
  },
  link: {
    color: "#4f46e5",
    textDecoration: "none",
    fontWeight: "500",
  },
};
