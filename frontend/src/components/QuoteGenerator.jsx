import React, { useState } from "react";
import axios from "axios";

export default function QuoteGenerator() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);

  const getQuote = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/quote");
      setQuote(res.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Motivational Quote</h2>
      <button onClick={getQuote} disabled={loading}>
        Get Quote
      </button>
      {loading && <p>Loading...</p>}
      {quote && (
        <div>
          <p>"{quote.text}"</p>
          <em>- {quote.author}</em>
        </div>
      )}
    </div>
  );
}

