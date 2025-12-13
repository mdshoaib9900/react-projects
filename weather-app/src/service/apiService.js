const API_KEY=import.meta.env.VITE_WEATHER_API;
export async function apiService(lat,lon) {
    const url=`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
    try {
        const data=await fetch(url);

        if(!data.ok){
            throw new Error("no data found");
        }
        const result=await data.json();
        return{
            aqi: result.list[0].main.aqi,
            pm2_5: result.list[0].components.pm2_5,
            pm10:result.list[0].components.pm10,
            co: result.list[0].components.co,
        }
    } catch (error) {
        throw new Error(error.message || "data not found");
    }   
}