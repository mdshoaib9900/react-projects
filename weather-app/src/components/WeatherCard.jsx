function WeatherCard({ data }) {
  return (
    <div className="max-w-md mx-auto mt-6 p-6 rounded-2xl shadow-xl bg-blue-300 backdrop-blur-md border border-white/30 text-gray-900">
      
      {/* Location */}
      <div className="text-center mb-4">
        <h1 className="text-2xl font-bold tracking-wide">
          {data.city}, {data.country}
        </h1>
        <p className="text-sm text-gray-700 capitalize">{data.description}</p>
      </div>

      {/* Weather Icon + Temperature */}
      <div className="flex flex-col items-center mb-6">
        <img
          src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
          alt={data.description}
          className="w-20 h-20"
        />
        <h1 className="text-4xl font-extrabold text-gray-900">
          {data.temperature}°C
        </h1>
        <p className="text-gray-700">Feels like {data.feelsLike}°C</p>
      </div>

      {/* Extra Details */}
      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="p-3 bg-white/30 rounded-xl">
          <h2 className="text-lg font-semibold">Wind</h2>
          <p>{data.windSpeed} m/s</p>
        </div>

        <div className="p-3 bg-white/30 rounded-xl">
          <h2 className="text-lg font-semibold">Humidity</h2>
          <p>{data.humidity}%</p>
        </div>

        <div className="p-3 bg-white/30 rounded-xl">
          <h2 className="text-lg font-semibold">Latitude</h2>
          <p>{data.lat}</p>
        </div>

        <div className="p-3 bg-white/30 rounded-xl">
          <h2 className="text-lg font-semibold">Longitude</h2>
          <p>{data.lon}</p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
