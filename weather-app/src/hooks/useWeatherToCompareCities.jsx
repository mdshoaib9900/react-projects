import React from 'react'
import { useState } from 'react'
import { compareWeatherData } from '../service/compareWeatherData'
import { apiService } from '../service/apiService';
function useWeatherToCompareCities() {
    const [weatherData1,setWeatherData1] =useState(null);
    const [weatherData2,setWeatherData2] =useState(null);
    const [loading,setLoading]=useState(false);
    const [error,setError] =useState(null);
    async function compare2cities(cityA,cityB) {
        setLoading(true);
        setError(null);

        try {
            const result=await compareWeatherData(cityA,cityB);
            const [aqi1,aqi2]=await Promise.all([
                apiService(result.city1.lat,result.city1.lon),
                apiService(result.city2.lat,result.city2.lon),
            ]);
            setWeatherData1(result.city1);
            setWeatherData2(result.city2);
        setWeatherData1({
        ...result.city1,
        aqi: aqi1.aqi,
        pm2_5: aqi1.pm2_5,
        pm10: aqi1.pm10,
        co: aqi1.co,
      });

      setWeatherData2({
        ...result.city2,
        aqi: aqi2.aqi,
        pm2_5: aqi2.pm2_5,
        pm10: aqi2.pm10,
        co: aqi2.co,
      });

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