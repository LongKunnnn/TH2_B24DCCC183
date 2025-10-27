import React, { useState } from "react";
import axios from "axios";
import { WeatherData } from "../types/Weather";

const WeatherApp: React.FC = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);

  const fetchWeather = async () => {
    try {
      const response = await axios.get<WeatherData>(`https://wttr.in/${city}?format=j1`);
      setWeather(response.data);
    } catch (error) {
      alert("Không tìm thấy thành phố hoặc lỗi kết nối!");
    }
  };

  return (
  <div className="container">
    <h2>🌤️ Ứng dụng thời tiết</h2>
    <input
      type="text"
      value={city}
      onChange={(e) => setCity(e.target.value)}
      placeholder="Nhập tên thành phố..."
    />
    <button onClick={fetchWeather}>Xem thời tiết</button>

    {weather && (
      <div className="weather-result">
        <h3>{city}</h3>
        <p>Nhiệt độ: {weather.current_condition[0].temp_C}°C</p>
        <p>Thời tiết: {weather.current_condition[0].weatherDesc[0].value}</p>
      </div>
    )}
  </div>
);

};

export default WeatherApp;
