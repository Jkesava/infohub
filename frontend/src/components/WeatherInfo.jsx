import React, { useState } from "react";
import axios from "axios";

export default function WeatherInfo() {
  const [city, setCity] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await axios.get("http://localhost:5000/api/weather", {
        params: { city }
      });
      setResult(res.data);
    } catch (err) {
      setError("Could not fetch weather.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Weather Info</h2>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={e => setCity(e.target.value)}
      />
      <button onClick={getWeather} disabled={!city || loading}>
        Get Weather
      </button>
      {loading && <p>Loading...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}
      {result && (
        <div>
          <h3>{result.city}</h3>
          <p>{result.temperature}°C, {result.description} <img src={`http://openweathermap.org/img/wn/${result.icon}.png`} alt="" /></p>
        </div>
      )}
    </div>
  );
}

