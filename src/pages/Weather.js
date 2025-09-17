import React, { useEffect, useState } from "react";

const cityToCoords = {
  Chennai: { lat: 13.0827, lon: 80.2707 },
  Delhi: { lat: 28.6139, lon: 77.2090 },
  Mumbai: { lat: 19.0760, lon: 72.8777 },
  Bengaluru: { lat: 12.9716, lon: 77.5946 },
  Hyderabad: { lat: 17.3850, lon: 78.4867 },
};

export default function Weather() {
  const [city, setCity] = useState("Chennai");
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchForecast = async (selectedCity) => {
    const coords = cityToCoords[selectedCity];
    if (!coords) return;
    try {
      setLoading(true);
      setError("");
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch forecast");
      const data = await res.json();
      setForecast(data);
    } catch (e) {
      setError(e.message || "Unable to load weather");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForecast(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const days = forecast?.daily?.time || [];
  const max = forecast?.daily?.temperature_2m_max || [];
  const min = forecast?.daily?.temperature_2m_min || [];

  return (
    <section className="container">
      <h1>Weather Forecast</h1>
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
        <label htmlFor="city">City:</label>
        <select id="city" value={city} onChange={(e) => { setCity(e.target.value); fetchForecast(e.target.value); }} style={styles.select}>
          {Object.keys(cityToCoords).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button className="btn" onClick={() => fetchForecast(city)}>Refresh</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <div style={styles.error}>{error}</div>}

      {!loading && !error && days.length > 0 && (
        <div style={styles.grid}>
          {days.map((d, idx) => (
            <div key={d} style={styles.card}>
              <div style={styles.day}>{new Date(d).toLocaleDateString()}</div>
              <div><strong>Max:</strong> {max[idx]}°C</div>
              <div><strong>Min:</strong> {min[idx]}°C</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

const styles = {
  select: { padding: 8, borderRadius: 8, border: '1px solid #ddd' },
  error: { color: '#b91c1c', background: '#fee2e2', border: '1px solid #fecaca', padding: '8px 10px', borderRadius: 6 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginTop: 12 },
  card: { background: '#fff', border: '1px solid #ececec', borderRadius: 8, padding: 12 },
  day: { marginBottom: 6, color: '#2b6cb0', fontWeight: 600 }
};


