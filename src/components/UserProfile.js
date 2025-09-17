import React from 'react';

export default function UserProfile({ name, email, address, orders }) {
  return (
    <div className="user-profile">
      <h2>{name}</h2>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Address:</strong> {address}</p>
      <h3>Order History</h3>
      {orders.length > 0 ? (
        <ul>
          {orders.map((o, index) => (
            <li key={index}>
              {o.item} — ₹{o.price}
            </li>
          ))}
        </ul>
      ) : (
        <p>No orders yet.</p>
      )}
    </div>
  );
}
