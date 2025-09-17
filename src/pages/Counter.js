import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <section className="container">
      <h1>Counter</h1>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
        <label htmlFor="step">Step:</label>
        <input
          id="step"
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value) || 0)}
          style={{ width: 80, padding: 6, borderRadius: 6, border: '1px solid #ddd' }}
        />
      </div>
      <p>Value: {count}</p>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button className="btn" onClick={() => setCount(count + step)}>Increment</button>
        <button className="btn" onClick={() => setCount(count - step)}>Decrement</button>
        <button className="btn" onClick={() => setCount(0)}>Reset</button>
      </div>
    </section>
  );
}
