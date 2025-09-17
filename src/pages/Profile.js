import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Profile() {
  const { user } = useContext(UserContext);

  return (
    <section className="container">
      <h1>Profile</h1>
      {user ? (
        <div style={styles.card}>
          <div style={styles.row}><strong>Name:</strong> <span>{user.name}</span></div>
          {user.age != null && (
            <div style={styles.row}><strong>Age:</strong> <span>{user.age}</span></div>
          )}
          <div style={styles.row}><strong>Email:</strong> <span>{user.email}</span></div>
          {user.gender && (
            <div style={styles.row}><strong>Gender:</strong> <span>{user.gender}</span></div>
          )}
        </div>
      ) : (
        <p>No user logged in.</p>
      )}
    </section>
  );
}

const styles = {
  card: { background: '#fff', border: '1px solid #ececec', borderRadius: 8, padding: 16, display: 'grid', gap: 8, maxWidth: 480 },
  row: { display: 'flex', gap: 8 }
};
