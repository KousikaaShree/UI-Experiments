import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="container">
      <h1>Contact Us</h1>
      {!submitted ? (
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', maxWidth: 520 }}>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} style={styles.input} />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} style={styles.input} />
          <textarea name="message" placeholder="Message" rows="5" value={form.message} onChange={handleChange} style={styles.textarea} />
          <button className="btn" type="submit" style={{ width: 'fit-content' }}>Send</button>
        </form>
      ) : (
        <p>Thanks, {form.name}! We'll get back to you at {form.email}.</p>
      )}
      <div style={{ marginTop: 20, color: '#666' }}>
        <p>📍 Chennai, India</p>
        <p>📞 +91 98765 43210</p>
        <p>✉️ support@eshop.com</p>
      </div>
    </section>
  );
}

const styles = {
  input: { padding: '10px', borderRadius: 8, border: '1px solid #ddd' },
  textarea: { padding: '10px', borderRadius: 8, border: '1px solid #ddd', resize: 'vertical' },
};


