import React, { useState } from "react";
import axios from "axios";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const convert = async () => {
    setLoading(true);
    setResult(null);
    setError("");
    try {
      const res = await axios.get("http://localhost:5000/api/convert", {
        params: { amount }
      });
      setResult(res.data);
    } catch (err) {
      setError("Invalid amount or API error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Currency Converter</h2>
      <input
        type="number"
        placeholder="INR Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />
      <button onClick={convert} disabled={!amount || loading}>
        Convert
      </button>
      {loading && <p>Loading...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}
      {result && (
        <div>
          <p>USD: <b>{result.USD}</b></p>
          <p>EUR: <b>{result.EUR}</b></p>
        </div>
      )}
    </div>
  );
}

