function WeatherComparisonCard({ data1, data2}) {
  if (!data1 || !data2) return null;

  const betterTemp =
    data1.temperature < data2.temperature ? data1.city : data2.city;

  const betterHumidity =
    data1.humidity < data2.humidity ? data1.city : data2.city;

  const betterWind =
    data1.windSpeed < data2.windSpeed ? data1.city : data2.city;

   const betterAqi = data1.aqi < data2.aqi ? data1.city : data2.city;


  return (
    <div className="mt-10 w-[90%] max-w-4xl mx-auto bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-xl p-6">
      
      {/* Title */}
      <h2 className="text-2xl font-bold text-center text-white mb-6">
        City Weather Comparison
      </h2>

      {/* City Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        {/* City 1 */}
        <div className="bg-white/30 rounded-xl p-4 text-center">
          <h3 className="text-xl font-semibold mb-2">
            {data1.city}, {data1.country}
          </h3>
          <p> Temp: {data1.temperature}°C</p>
          <p> Humidity: {data1.humidity}%</p>
          <p> Wind: {data1.windSpeed} m/s</p>
          <p className="capitalize">☁ {data1.description}</p>
        </div>

        {/* City 2 */}
        <div className="bg-white/30 rounded-xl p-4 text-center">
          <h3 className="text-xl font-semibold mb-2">
            {data2.city}, {data2.country}
          </h3>
          <p> Temp: {data2.temperature}°C</p>
          <p> Humidity: {data2.humidity}%</p>
          <p> Wind: {data2.windSpeed} m/s</p>
          <p className="capitalize">☁ {data2.description}</p>
        </div>
      </div>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        {/* City 1 Aqi */}
        <div className="bg-white/30 rounded-xl p-4 text-center">
          <h3 className="text-xl font-semibold mb-2">
            {data1.city}, {data1.country}
          </h3>
          <p> AQI: {data1.aqi}</p>
          <p> PM2_5: {data1.pm2_5}</p>
          <p> PM_10: {data1.pm10} </p>
          <p>CO:{data1.co}</p>
        </div>

        {/* City 2 Aqi */}
        <div className="bg-white/30 rounded-xl p-4 text-center">
          <h3 className="text-xl font-semibold mb-2">
            {data2.city}, {data2.country}
          </h3>
            <p> AQI: {data2.aqi}</p>
            <p> PM2_5: {data2.pm2_5}</p>
            <p> PM_10: {data2.pm10} </p>
            <p>CO:{data2.co}</p>
        </div>
      </div>
      


      {/* Comparison Results */}
      <div className="bg-white/30 rounded-xl p-4 text-center">
        <h3 className="text-xl font-semibold mb-3">Comparison Result</h3>
        <p>Better Aqi City:  <span className="font-bold text-green-600 text-2xl">{betterAqi}</span> </p>
        <p> Cooler City: <span className="font-bold">{betterTemp}</span></p>
        <p> Less Humid City: <span className="font-bold">{betterHumidity}</span></p>
        <p> Less Windy City: <span className="font-bold">{betterWind}</span></p>
      </div>
      
    </div>
  );
}

export default WeatherComparisonCard;
