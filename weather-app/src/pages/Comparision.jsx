import React, { useState } from "react";
import useWeatherToCompareCities from "../hooks/useWeatherToCompareCities";
import WeatherComparisionCard from "../components/WeatherComparisionCard";
import Navbar from "../components/Navbar";

function Comparision() {
  const {
    weatherData1,
    weatherData2,
    loading,
    error,
    compare2cities,
  } = useWeatherToCompareCities();

  const [city1, setCity1] = useState("");
  const [city2, setCity2] = useState("");

  function handleSearch() {
    if(!city1 || !city2){
        alert("please enter the city name");
        return;
    }
    compare2cities(city1, city2);
  }

  return (
      <div className="min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600 flex flex-col items-center py-10 text-white">
        <Navbar/>
      <h1 className="text-3xl font-bold mb-6">Weather Comparison</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          onChange={(e) => setCity1(e.target.value)}
          placeholder="Enter first city"
          className="px-4 py-2 rounded-lg text-black bg-white"
        />

        <input
          type="text"
          onChange={(e) => setCity2(e.target.value)}
          placeholder="Enter second city"
          className="px-4 py-2 rounded-lg text-black bg-white"
        />

        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-white text-blue-600 font-semibold rounded-lg cursor-pointer"
        >
          Compare
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-200">{error}</p>}

      {weatherData1 && weatherData2 && (
        <div className="mt-10 w-full flex justify-center">
          <WeatherComparisionCard
            data1={weatherData1}
            data2={weatherData2}
          />
        </div>
      )}
    </div>
  );
}

export default Comparision;
