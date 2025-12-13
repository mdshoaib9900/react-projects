function WeatherCard({ data }) {
  console.log("WeatherCard data:", data);
  const aqiMap = {
    1: { label: "Good", color: "text-green-600" },
    2: { label: "Fair", color: "text-lime-600" },
    3: { label: "Moderate", color: "text-yellow-600" },
    4: { label: "Poor", color: "text-orange-600" },
    5: { label: "Very Poor", color: "text-red-600" },
  };

  const aqiInfo = aqiMap[data.aqi] || {};

  return (
    <div className="max-w-md w-[1000px] h-full mx-auto mt-6 p-6 rounded-2xl shadow-xl bg-blue-300 backdrop-blur-md border border-white/30 text-gray-900">
      
      {/* Location */}
      <div className="text-center mb-4">
        <h1 className="text-2xl font-bold tracking-wide">
          {data.city}, {data.country}
        </h1>
        <p className="text-sm text-gray-700 capitalize">
          {data.description}
        </p>
      </div>

      {/* Weather Icon + Temperature */}
      <div className="flex flex-col items-center mb-6">
        <img
          src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
          alt={data.description}
          className="w-20 h-20"
        />
        <h1 className="text-4xl font-extrabold">
          {data.temperature}°C
        </h1>
        <p className="text-gray-700">
          Feels like {data.feelsLike}°C
        </p>
      </div>

      {/* Weather Details */}
      <div className="grid grid-cols-2 gap-4 text-center mb-6">
        <div className="p-3 bg-white/30 rounded-xl">
          <h2 className="font-semibold">Wind</h2>
          <p>{data.windSpeed} m/s</p>
        </div>

        <div className="p-3 bg-white/30 rounded-xl">
          <h2 className="font-semibold">Humidity</h2>
          <p>{data.humidity}%</p>
        </div>

        <div className="p-3 bg-white/30 rounded-xl">
          <h2 className="font-semibold">Latitude</h2>
          <p>{data.lat}</p>
        </div>

        <div className="p-3 bg-white/30 rounded-xl">
          <h2 className="font-semibold">Longitude</h2>
          <p>{data.lon}</p>
        </div>
      </div>

      {/* AQI Section */}
      <div className="grid grid-cols-2 gap-4 text-center">
        <h1 className="col-span-2 text-xl font-bold text-gray-800">
          Air Quality
        </h1>

        <div className="p-3 bg-white/30 rounded-xl col-span-2">
          <h2 className="font-semibold">AQI</h2>
          <p className={`text-lg font-bold ${aqiInfo.color}`}>
            {data.aqi} – {aqiInfo.label}
          </p>
        </div>

        <div className="p-3 bg-white/30 rounded-xl">
          <h2 className="font-semibold">PM2.5</h2>
          <p>{data.pm2_5} µg/m³</p>
        </div>

        <div className="p-3 bg-white/30 rounded-xl">
          <h2 className="font-semibold">PM10</h2>
          <p>{data.pm10} µg/m³</p>
        </div>

        <div className="p-3 bg-white/30 rounded-xl col-span-2">
          <h2 className="font-semibold">CO</h2>
          <p>{data.co} µg/m³</p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
