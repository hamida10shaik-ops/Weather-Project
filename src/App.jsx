import React, { useState } from "react";
import "./App.css"

function App() {
  const [input, setInput] = useState("");
  const [data, setData] = useState(null);

  function handleInput(e) {
    setInput(e.target.value);
  }

  async function weatherData() {
    var API_KEY = "f4cd0da455769bc620e9f71b0001cc2d";

    var result = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${API_KEY}`
    );

    var response = await result.json();

    if (response.main) {
      setData(response.main);
    } else {
      setData(null);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Weather App</h1>

        <input
          value={input}
          onChange={handleInput}
          type="text"
          placeholder="Enter city name..."
          className="input"
        />

        <button className="btn" onClick={weatherData}>
          Check Weather
        </button>

        {data ? (
          <div className="weather-box">
            <h2>Temperature: {data.temp}</h2>
            <h3>Feels Like: {data.feels_like}</h3>
            <h3>Humidity:{ data.humidity}</h3>
            <h3>Pressure:{data.pressure}</h3>
          </div>
        ) : (
          <p className="error">No City Found</p>
        )}
      </div>
    </div>
  );
}

export default App;
