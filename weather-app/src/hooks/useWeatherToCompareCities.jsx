import React from 'react'
import { useState } from 'react'
import { compareWeatherData } from '../service/compareWeatherData'
function useWeatherToCompareCities() {
    const [weatherData1,setWeatherData1] =useState("");
    const [weatherData2,setWeatherData2] =useState("");
    const [loading,setLoading]=useState(false);
    const [error,setError] =useState(null);
    async function compare2cities(cityA,cityB) {
        setLoading(true);
        setError(null);

        try {
            const result=await compareWeatherData(cityA,cityB);
            setWeatherData1(result.city1);
            setWeatherData2(result.city2);

        } catch (error) {
            setError(error);
        }finally{
            setLoading(false);
        }
    }
  return {
    weatherData1,
    weatherData2,
    error,
    loading,
    compare2cities,

  }
}

export default useWeatherToCompareCities