const API_KEY=import.meta.env.VITE_WEATHER_API;
export async function compareWeatherData(city1,city2){
    if(!city2 || !city1){
        throw new Error("not city name entered");
    }
    const url1=`https://api.openweathermap.org/data/2.5/weather?q=${city1}&appid=${API_KEY}`;
    const url2=`https://api.openweathermap.org/data/2.5/weather?q=${city2}&appid=${API_KEY}`;

    try {
        const [res1,res2]=await  Promise.all([
            fetch(url1),
            fetch(url2)
        ]);

        if (!res1.ok || !res2.ok) {
      throw new Error("Failed to fetch one or both cities");

    }

      const [data1,data2]=await Promise.all([
        res1.json(),
        res2.json(),
      ]);


       const cityData1 = {
      city: data1.name,
      country: data1.sys.country,
      temperature: data1.main.temp,
      feelsLike: data1.main.feels_like,
      humidity: data1.main.humidity,
      windSpeed: data1.wind.speed,
      description: data1.weather[0].description,
      lat: data1.coord.lat,   // ✅ REQUIRED
      lon: data1.coord.lon, 
    };

    const cityData2 = {
      city: data2.name,
      country: data2.sys.country,
      temperature: data2.main.temp,
      feelsLike: data2.main.feels_like,
      humidity: data2.main.humidity,
      windSpeed: data2.wind.speed,
      description: data2.weather[0].description,
      lat: data2.coord.lat,   // ✅ REQUIRED
      lon: data2.coord.lon, 
    };

    return{
        city1 : cityData1,
       city2 :  cityData2,
    }
        


    } catch (error) {
         throw new Error(error.message || "Weather comparison failed");
    }

}