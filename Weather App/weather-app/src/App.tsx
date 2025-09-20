// src/App.tsx
import React, { useState } from 'react';
import { getWeatherByCity } from './TomorrowService';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [data, setData] = useState<any | null>(null);
  const [error, setError] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSearch = async () => {
    setError('');
    setShowAdvanced(false);
    try {
      const response = await getWeatherByCity(city);
      setData(response.data.values);
    } catch (err: any) {
      console.error('API ERROR', err);
      setError('Too many requests or invalid input');
    }
  };

  return (
    <div className="weather-app">
      <h1 className="title">🌤 Weather Dashboard</h1>
      <div className="search-container">
        <input
          className="search-input"
          type="text"
          placeholder="Enter city e.g. Lagos"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="search-btn" onClick={handleSearch}>Search</button>
      </div>
      {error && <p className="error">{error}</p>}
      {data && (
        <div className="cards-container">
          {/* Basic Info */}
          <div className="card">
            <h3>Temperature</h3>
            <p>{data.temperature ? `${data.temperature} °C` : 'N/A'}</p>
            <h4>{data.conditions || 'Condition N/A'}</h4>
            {/* Add more basic info as needed */}
          </div>
          {/* Advanced Toggle */}
          <button
            className="advanced-btn"
            onClick={() => setShowAdvanced((prev) => !prev)}
          >
            {showAdvanced ? 'Hide Advanced' : 'Show Advanced'}
          </button>
          {/* Advanced Info */}
          {showAdvanced && (
            <div className="advanced-details">
              {Object.entries(data).map(([key, value]) => (
                !['temperature', 'conditions'].includes(key) && (
                  <div key={key}>
                    <strong>{key}:</strong> {String(value)}
                  </div>
                )
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
