import React, { useState } from 'react'
import { useWeather } from '../hooks/useWeather'
import WeatherCard from '../components/WeatherCard'
function Home() {
    const { weatherData, loading, error, fetchWeather } = useWeather();
    const [city,setCity]=useState("");
    function handleSearch(){
        fetchWeather(city);
    }
  return (
    <>
    <input type="text" 
    onChange={(e)=> setCity(e.target.value)}
    placeholder='enter the city name'/>
    <button onClick={handleSearch}>Search</button>
    {loading && <p>loading...</p>}
    {error && <p>error...</p>}

    {weatherData &&<WeatherCard data={weatherData}/>}
    </>
  )
}

export default Home