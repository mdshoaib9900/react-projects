import React, { useEffect } from 'react'
import { useState } from 'react'
import { fetchWeatherData } from '../service/useWeatherApi';
import { weatherDataTranslation } from '../service/weatherDataTranslation';
export function useWeather() {
    const [weatherData,setWeatherData] =useState("");
    const [loading,setLoading]=useState(false);
    const [error,setError] =useState(null);
    const [language,setLanguage]=useState("");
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
        const fullData={
            ...result,
            description:translated.description,
            city:translated.city,
        }

            setWeatherData(fullData);
        } catch (error) {
            setError(error.message);
        }finally{
            setLoading(false);
        }
    }
    useEffect(()=>{
       if(lastCity){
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

