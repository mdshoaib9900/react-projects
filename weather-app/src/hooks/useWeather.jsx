import React from 'react'
import { useState } from 'react'
import { fetchWeatherData } from '../service/useWeatherApi';
export function useWeather() {
    const [weatherData,setWeatherData] =useState("");
    const [loading,setLoading]=useState(false);
    const [error,setError] =useState(null);
    

    async function fetchWeather(city) {
        setLoading(true);
        setError(null);
        try {
            const result=await fetchWeatherData(city);
            setWeatherData(result);
        } catch (error) {
            setError(error.message);
        }finally{
            setLoading(false);
        }
    }

  return {
   weatherData,
   loading,
   error,
   fetchWeather,
  }
}

