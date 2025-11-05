import React, { useState } from "react";
import WeatherInfo from "./components/WeatherInfo";
import CurrencyConverter from "./components/CurrencyConverter";
import QuoteGenerator from "./components/QuoteGenerator";
import './styles.css';

function App() {
  const [currentTab, setCurrentTab] = useState("weather");

  return (
    <div className="app-container">
      <h1>InfoHub</h1>
      <div className="tab-buttons">
        <button onClick={() => setCurrentTab("weather")}>Weather</button>
        <button onClick={() => setCurrentTab("currency")}>Currency</button>
        <button onClick={() => setCurrentTab("quote")}>Quote</button>
      </div>
      <div className="modules">
        {currentTab === "weather" && <WeatherInfo />}
        {currentTab === "currency" && <CurrencyConverter />}
        {currentTab === "quote" && <QuoteGenerator />}
      </div>
    </div>
  );
}

export default App;

