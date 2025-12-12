const API_KEY=import.meta.env.VITE_WEATHER_API;
export async function weatherDataTranslation(language,lat,long){
    if (!lat || !long) {
  throw new Error("Latitude and longitude are required");
}
    const url=`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${API_KEY}&lang=${language}`;
    try {
        const response=await fetch(url);
        if(!response.ok){
            const err=await response.json();
            throw new Error("no repsonse" || err.message);
        }
        const data=await response.json();
        return{
            city: data.name,
            country: data.sys.country,
            description: data.weather[0].description,
        }
    } catch (error) {
        throw new Error(error.message || "weather data failed to fetch");
    }
}