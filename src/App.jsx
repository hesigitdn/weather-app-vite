import { useState } from "react";
import { fetchWeatherByCity, fetchWeatherByCoords } from "./api";
import WeatherCard from "./components/WeatherCard";
import SearchBar from "./components/SearchBar";
import LocationButton from "./components/LocationButton";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    setError("");
    try {
      const data = await fetchWeatherByCity(city);
      setWeather(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation tidak didukung");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setError("");
        try {
          const data = await fetchWeatherByCoords(
            pos.coords.latitude,
            pos.coords.longitude
          );
          setWeather(data);
        } catch (err) {
          setError(err.message);
        }
      },
      () => setError("Tidak bisa mengakses lokasi")
    );
  };

  return (
    <div className="app">
      <h1>Cuaca Sekarang</h1>
      <SearchBar onSearch={handleSearch} />
      <LocationButton onGetLocation={handleLocation} />
      {error && <div className="error">{error}</div>}
      <WeatherCard weather={weather} />
    </div>
  );
}

export default App;