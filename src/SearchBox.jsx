import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function Searchbox({ updateInfo }) {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  let getWeatherInfo = async (cityName) => {
    let response = await fetch(
      `${API_URL}?q=${cityName}&appid=${API_KEY}&units=metric`,
    );
    let jsonresponse = await response.json();
    console.log(jsonresponse);
    
    
    const responseCode = String(jsonresponse.cod);
    if (responseCode !== "200" && jsonresponse.cod !== undefined) {
      throw new Error(jsonresponse.message || "City not found");
    }
    
    let result = {
      city: cityName,
      temp: jsonresponse.main.temp,
      tempMin: jsonresponse.main.temp_min,
      tempMax: jsonresponse.main.temp_max,
      humidity: jsonresponse.main.humidity,
      feelslike: jsonresponse.main.feels_like,
      weather: jsonresponse.weather[0].description,
    };
    console.log(result);
    return result;
  };

  let handleChange =  (evt) => {
    setCity(evt.target.value);
    setError(false); 
  };

  let handleSubmit = async (evt) => {
    evt.preventDefault();
    if (!city.trim()) return; 
    
    setError(false); 
    const cityToSearch = city.trim();
    setCity(""); 
    
    try {
      let newInfo = await getWeatherInfo(cityToSearch);
      updateInfo(newInfo);
      setError(false); 
    } catch(err) {
      setError(true);
      console.error("Error fetching weather:", err);
    }
  };


  return (
    <div className="SearchBox">

      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
          fullWidth
        />
        <Button variant="contained" type="submit">
          Search
        </Button>
        {error && (
          <p className="error-message">
            City not found! Please check the spelling and try again.
          </p>
        )}
      </form>
    </div>
  );
}
