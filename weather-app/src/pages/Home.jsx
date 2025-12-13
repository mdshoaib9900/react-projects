import React, { useState } from "react";
import { useWeather } from "../hooks/useWeather";
import Navbar from "../components/Navbar";
import WeatherCard from "../components/WeatherCard"
function Home() {
  const {
    weatherData,
    loading,
    error,
    fetchWeather,
    language,
    setLanguage,
  } = useWeather();

  const [city, setCity] = useState("");

  function handleSearch() {
    fetchWeather(city);
  }


  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-blue-500 to-indigo-600 flex flex-col items-center justify-start py-10">
      <Navbar/>
      {/* Heading */}
      <h1 className="text-4xl text-white font-extrabold tracking-wide mb-8 drop-shadow-md">
        Weather Finder
      </h1>

      {/* Search Section */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-center gap-4 w-[90%] md:w-[600px]">

        {/* City Input */}
        <input
          type="text"
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          className="w-full px-4 py-2 rounded-xl outline-none bg-white/70 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-white"
        />

        {/* Language Dropdown */}
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="px-4 py-2 rounded-xl bg-white/70 text-gray-800 focus:ring-2 focus:ring-white"
        >
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="ja">Japanese</option>
        </select>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-white text-blue-600 font-semibold rounded-xl shadow hover:bg-gray-100 transition"
        >
          Search
        </button>
      </div>

      {/* Loading / Error */}
      <div className="mt-6">
        {loading && <p className="text-white text-lg">Loading...</p>}
        {error && <p className="text-red-200 text-lg">{error}</p>}
      </div>

      {/* Weather Card */}
      {weatherData && (
        <div className="mt-10">
          <WeatherCard data={weatherData} />
        </div>
      )}
    </div>
  );
}

export default Home;
