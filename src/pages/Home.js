import React from 'react';
import ProductCard from '../components/ProductCard';

// sample static product list — later experiments will fetch or CRUD this data
const sampleProducts = [
  {
    id: 1,
    title: 'Classic T-Shirt',
    price: 399,
    description: 'Comfortable cotton t-shirt',
    image: 'shirt.jpg'
  },
  {
    id: 2,
    title: 'Sneakers',
    price: 2499,
    description: 'Everyday sneakers for walking',
    image: 'sneakers.jpg'
  },
  {
    id: 3,
    title: 'Headphones',
    price: 1299,
    description: 'Noise-reducing headphones',
    image: 'headphones.jpg'
  },
];

export default function Home() {
  const handleAddToCart = (product) => {
    // placeholder behavior — later we'll connect to cart state / backend
    alert(`${product.title} added to cart`);
  };

  return (
    <section className="home">
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>
          Welcome to <span style={{ color: '#ff6600' }}>E-Shop</span>
        </h1>
        <p style={styles.heroSubtitle}>
          One project implementing 10 React experiments — explore all features from the top navigation.
        </p>
        <button style={styles.heroBtn}>Shop Now</button>
      </div>

      {/* Featured Products */}
      <div style={styles.productsSection}>
        <h2 style={styles.sectionTitle}>Featured Products</h2>
        <div style={styles.productGrid}>
          {sampleProducts.map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #1e1e2f, #2d2d44)',
    color: 'white',
    textAlign: 'center',
    padding: '48px 16px',
    borderRadius: '0 0 36px 36px',
    marginBottom: '24px',
  },
  heroTitle: {
    fontSize: '2.5rem',
    marginBottom: '10px',
  },
  heroSubtitle: {
    fontSize: '1.05rem',
    marginBottom: '16px',
    color: '#ddd',
    maxWidth: '720px',
    margin: '0 auto',
  },
  heroBtn: {
    padding: '10px 18px',
    backgroundColor: '#ff6600',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: '0.3s',
  },
  productsSection: {
    padding: '24px 12px',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: '1.8rem',
    marginBottom: '18px',
    color: '#333',
  },
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '12px',
    justifyItems: 'center',
  },
};
