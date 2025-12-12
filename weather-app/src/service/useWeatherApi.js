const API_KEY=import.meta.env.VITE_WEATHER_API;
export async function fetchWeatherData(city){
    if(!city){
        throw new Error("city name is required");
    }
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;
    try{
        const response=await fetch(url);
        if(!response.ok){
            const err=await response.json();
            throw new Error(err.message || "Unable to fetch weather data");
        }

    const data= await response.json();
    // console.log(data);
    return {
      city: data.name,
      country: data.sys.country,
      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      lat: data.coord.lat,
      lon: data.coord.lon,
    };
    }catch(error){
        throw new Error(error.message || "weather data failed to fetch");
    }

}