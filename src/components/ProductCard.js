import React from 'react';

export default function ProductCard({ product, onAddToCart }) {
  // product: { id, title, price, description, image }
  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} className="product-img" />
      <div className="product-body">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="product-meta">
          <strong>₹{product.price}</strong>
          <button onClick={() => onAddToCart?.(product)} className="btn">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
