import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

const ApiKey = "0a5550970cc87756ffe90be0d44e1c46";

function App() {
  return (
    <>
      <Header />
      <BodyArea />
    </>
  );

  function Header() {
    return <h1>Hashir's Weather App</h1>;
  }
}

function BodyArea() {
  const [input, setInput] = useState("");
  const [Error, setError] = useState("");
  const [weather, setWeather] = useState("");

  const handleFetchWeather = async () => {
    if (!input) return;
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${ApiKey}`
      );
      if (!response.ok) {
        throw new Error("City not found make sure you enter correct one");
      }
      const Data = await response.json();
      setError("");
      setWeather(Data);
    } catch (error) {
      setError(error.message);
      setWeather(null);
    }
  };

  return (
    <div>
      <label>Enter City Name here </label>
      <input
        type="text"
        placeholder="Enter your city"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleFetchWeather}>Get Weather</button>
      <h3>{Error}</h3> 
    </div>
  );
}
export default App;
