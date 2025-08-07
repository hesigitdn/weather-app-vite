import { Player } from "@lottiefiles/react-lottie-player";
import sunAnim from "../assets/sun.json"; // Ganti dengan animasi lain bila perlu

export default function WeatherCard({ weather }) {
  if (!weather) return null;
  const { main, name, weather: weatherInfo } = weather;
  // Icon mapping bisa dikembangkan sesuai kebutuhan
  return (
    <div className="weather-card">
      <h2>{name}</h2>
      <div className="weather-info">
        <Player
          autoplay
          loop
          src={sunAnim}
          style={{ height: "100px", width: "100px" }}
        />
        <div>
          <div className="temp">{Math.round(main.temp)}°C</div>
          <div>{weatherInfo[0].description}</div>
        </div>
      </div>
    </div>
  );
}