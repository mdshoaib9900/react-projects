import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-white/20 backdrop-blur-lg border-b border-white/30 shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo / Title */}
        <h1 className="text-xl font-bold text-white tracking-wide">
          WeatherApp
        </h1>

        {/* Navigation Links */}
        <div className="flex gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-white font-medium hover:underline ${
                isActive ? "underline underline-offset-4" : ""
              }`
            }
          >
            Weather
          </NavLink>

          <NavLink
            to="/comparision"
            className={({ isActive }) =>
              `text-white font-medium hover:underline ${
                isActive ? "underline underline-offset-4" : ""
              }`
            }
          >
            Comparison
          </NavLink>

          <NavLink
            to="/aqi"
            className={({ isActive }) =>
              `text-white font-medium hover:underline ${
                isActive ? "underline underline-offset-4" : ""
              }`
            }
          >
            AQI
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
