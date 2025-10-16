import { signOut } from "firebase/auth";
import { useState } from "react";
import { auth } from "../firebase";
import SearchBar from "../components/SearchBar.jsx";
import WeatherCard from "../components/WeatherCard.jsx";
import useWeather from "../hooks/useWeather.jsx";

export default function WeatherApp() {
  const [city, setCity] = useState("Lagos");
  const { weather, loading, error } = useWeather(city);
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-blue-400 to-white">
      <div className="mb-6 flex flex-col items-center justify-between">
        <h1 className="text-2xl font-bold mb-4">Weather App</h1>
        <div className="mb-4  flex items-center gap-3">
          <SearchBar onSearch={setCity} />
          <button
            onClick={() => signOut(auth)}
            className="bg-blue-500 text-white p-2 rounded mb-4 px-3 py-1 hover:bg-blue-600 transition"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="mb-4">
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {weather && <WeatherCard {...weather} />}
        {!loading && !error && !weather && (
          <p>Search for a city to get weather information.</p>
        )}
      </div>
    </div>
  );
}
