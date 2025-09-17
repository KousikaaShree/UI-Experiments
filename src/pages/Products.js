import React from 'react';
import ProductCard from '../components/ProductCard';

const products = [
  { id: 1, title: 'Backpack', price: 1599, description: 'Durable travel backpack', image: 'backpack.jpg' },
  { id: 2, title: 'Watch', price: 3299, description: 'Water-resistant wrist watch', image: 'watch.jpg' },
  { id: 3, title: 'Sunglasses', price: 899, description: 'UV protected sunglasses', image: 'sunglasses.jpg' },
  { id: 4, title: 'Bottle', price: 499, description: 'Insulated steel bottle', image: 'bottle.jpg' },
];

export default function Products() {
  const onAddToCart = (p) => alert(`${p.title} added to cart`);

  return (
    <section className="container">
      <h1>Products</h1>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}


