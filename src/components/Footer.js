import React from 'react';

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        {/* About */}
        <div style={styles.column}>
          <h3 style={styles.heading}>E-Shop</h3>
          <p style={styles.text}>
            Your one-stop online shop for fashion, electronics, and more.
          </p>
        </div>

        {/* Quick Links */}
        <div style={styles.column}>
          <h3 style={styles.heading}>Quick Links</h3>
          <ul style={styles.list}>
            <li><a href="/" style={styles.link}>Home</a></li>
            <li><a href="/products" style={styles.link}>Products</a></li>
            <li><a href="/contact" style={styles.link}>Contact</a></li>
            <li><a href="/about" style={styles.link}>About Us</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div style={styles.column}>
          <h3 style={styles.heading}>Contact</h3>
          <p style={styles.text}>📍 Chennai, India</p>
          <p style={styles.text}>📞 +91 98765 43210</p>
          <p style={styles.text}>✉️ support@eshop.com</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={styles.bottomBar}>
        <p style={styles.bottomText}>
          © {new Date().getFullYear()} E-Shop | Built for Learning Experiments
        </p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#111',
    color: '#ddd',
    marginTop: '40px',
    fontFamily: 'Arial, sans-serif',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  column: {
    flex: '1',
    minWidth: '250px',
    marginBottom: '20px',
  },
  heading: {
    color: '#ff6600',
    fontSize: '1.2rem',
    marginBottom: '10px',
  },
  text: {
    margin: '6px 0',
    fontSize: '0.95rem',
    color: '#bbb',
  },
  list: {
    listStyle: 'none',
    padding: 0,
  },
  link: {
    textDecoration: 'none',
    color: '#bbb',
    display: 'block',
    margin: '5px 0',
    transition: '0.3s',
  },
  bottomBar: {
    borderTop: '1px solid #333',
    textAlign: 'center',
    padding: '15px',
    backgroundColor: '#0d0d0d',
  },
  bottomText: {
    margin: 0,
    fontSize: '0.85rem',
    color: '#aaa',
  },
};
