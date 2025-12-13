import React, { useEffect } from 'react'
import { useState } from 'react'
import { fetchWeatherData } from '../service/useWeatherApi';
import { weatherDataTranslation } from '../service/weatherDataTranslation';
import { apiService } from '../service/apiService';
export function useWeather() {
    const [weatherData,setWeatherData] =useState("");
    const [loading,setLoading]=useState(false);
    const [error,setError] =useState(null);
    const [language,setLanguage]=useState("en");
    const [lastCity, setLastCity] = useState(null);
    
   
    async function fetchWeather(city) {
        setLoading(true);
        setError(null);
        setLastCity(city);
        try {
            const result=await fetchWeatherData(city);
            const translated = await weatherDataTranslation(
            language,
            result.lat,
            result.lon
        );
       const aqiResult = await apiService(result.lat, result.lon);

      const fullData = {
        ...result,
        description: translated.description,
        city: translated.city,
        aqi: aqiResult.aqi,
        pm2_5: aqiResult.pm2_5,
        pm10: aqiResult.pm10,
        co: aqiResult.co,
      };


            setWeatherData(fullData);
        } catch (error) {
            setError(error.message);
        }finally{
            setLoading(false);
        }
    }
    useEffect(()=>{
       if(lastCity && weatherData){
           fetchWeather(lastCity);
       }
},[language]);

  return {
   weatherData,
   loading,
   error,
   fetchWeather,
   language,
   setLanguage
  }
}

