import { useState } from "react";
import Searchbox from "./SearchBox";
import InfoBox from "./InfoBox";
import "./WeatherApp.css";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    
    city: "Kolkata",
    feelslike: 24.84,
    temp: 25.85,
    tempMin: 25.05,
    tempMax: 28,
    humidity: 47,
    weather: "haze",
  
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  }
  return (
    <div className="weather-app-container">
      <h1 className="app-title">Weather App</h1>
      <p className="app-subtitle">Get real-time weather information for any city</p>
      <Searchbox updateInfo={updateInfo}/>
      <InfoBox info={weatherInfo} />
    </div>
  )
}