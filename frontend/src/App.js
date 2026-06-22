import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const apiUrl = process.env.REACT_APP_API_URL || window.location.origin;
        const response = await axios.get(`${apiUrl}/api/satellite`);
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>🛰️ Composite-Virtual/Hybrid Satellite</h1>
        <p>Personal Continuity Virtual Satellite - Kenny Tran (ID: 19881201TRANTRONGKHAKENNYKHIA)</p>
      </header>

      <main>
        {loading && <p className="loading">Loading satellite data...</p>}
        {error && <p className="error">Error: {error}</p>}
        {data && (
          <div className="dashboard">
            <section className="card">
              <h2>📡 Satellite Status</h2>
              <p><strong>ID:</strong> {data.satelliteId}</p>
              <p><strong>Status:</strong> {data.status}</p>
              <p><strong>Reality Layers:</strong> {data.realityLayers}+</p>
              <p><strong>Timestamp:</strong> {new Date(data.timestamp).toLocaleString()}</p>
            </section>

            <section className="card">
              <h2>🌍 Data Streams</h2>
              <p><strong>Active Streams:</strong> {data.dataStreams}+</p>
              <p>Twitter • NewsAPI • CoinGecko • OpenWeatherMap • NASA</p>
            </section>

            <section className="card">
              <h2>🔐 Security</h2>
              <p><strong>Encryption:</strong> {data.encryption}</p>
              <p><strong>Authentication:</strong> {data.authentication}</p>
              <p><strong>Rate Limiting:</strong> Active</p>
            </section>

            <section className="card">
              <h2>📊 KKTT Particle Logic</h2>
              <p><strong>Dimensions:</strong> 6D-36D & 42D-112D</p>
              <p><strong>Matrix Status:</strong> Operational</p>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
