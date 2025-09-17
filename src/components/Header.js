import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        {/* Logo */}
        <h1 style={styles.logo}>
          <Link to="/" style={styles.logoLink}>
            E-Shop
          </Link>
        </h1>

        {/* Navigation */}
        <nav style={styles.nav}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/profile" style={styles.link}>Profile</Link>
          <Link to="/calculator" style={styles.link}>Calculator</Link>
          <Link to="/counter" style={styles.link}>Counter</Link>
          <Link to="/products" style={styles.link}>Products</Link>
          <Link to="/add-item" style={styles.link}>Add Item</Link>
          <Link to="/contact" style={styles.link}>Contact</Link>
          <Link to="/weather" style={styles.link}>Weather</Link>
          <Link to="/crud" style={styles.link}>CRUD</Link>
          <Link to="/todo" style={styles.link}>To-Do</Link>
          <Link to="/auth" style={styles.link}>Auth</Link>
          <Link to="/login" style={{ ...styles.link, ...styles.loginBtn }}>Login</Link>
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    background: '#111',
    color: 'white',
    padding: '15px 30px',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    margin: 0,
    fontSize: '1.8rem',
  },
  logoLink: {
    color: '#ff6600',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  nav: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1rem',
    transition: '0.3s',
  },
  loginBtn: {
    backgroundColor: '#ff6600',
    padding: '6px 14px',
    borderRadius: '6px',
    fontWeight: 'bold',
  },
};
