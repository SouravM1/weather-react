import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import SunnyIcon from "@mui/icons-material/Sunny";

export default function InfoBox({ info }) {
  const INIT_URL =
    "https://images.unsplash.com/photo-1696883849017-347630efdf78?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const HOT_URL =
    "https://images.unsplash.com/photo-1524594081293-190a2fe0baae?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const COLD_URL =
    "https://images.unsplash.com/photo-1668531387310-9c3c2f272d52?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const RAIN_URL =
    "https://images.unsplash.com/photo-1552486289-7a93ac6d69a5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  return (
    <div className="InfoBox">
      <h2>{info.city}</h2>
      <p style={{ marginTop: "-10px", opacity: 0.7 }}>
        {info.weather.charAt(0).toUpperCase() + info.weather.slice(1)}
      </p>

      <div className="cardContainer">
        <Card>
          <CardMedia
            image={
              info.humidity > 80
                ? RAIN_URL
                : info.temp > 20
                  ? HOT_URL
                  : COLD_URL
            }
            title={`Weather in ${info.city}`}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
              {info.humidity > 80 ? (
                <ThunderstormIcon
                  sx={{ fontSize: "2rem", color: "#1976d2", ml: 1 }}
                />
              ) : info.temp > 20 ? (
                <SunnyIcon sx={{ fontSize: "2rem", color: "#ff9800", ml: 1 }} />
              ) : (
                <AcUnitIcon
                  sx={{ fontSize: "2rem", color: "#03a9f4", ml: 1 }}
                />
              )}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component={"div"}
            >
              <div className="weather-details">
                <div>
                  <strong>Temperature:</strong> {Math.round(info.temp)}°C
                </div>
                <div>
                  <strong>Feels Like:</strong> {Math.round(info.feelslike)}°C
                </div>
                <div>
                  <strong>Min:</strong> {Math.round(info.tempMin)}°C
                </div>
                <div>
                  <strong>Max:</strong> {Math.round(info.tempMax)}°C
                </div>
                <div>
                  <strong>Humidity:</strong> {info.humidity}%
                </div>
                <div>
                  <strong>Condition:</strong>{" "}
                  {info.weather.charAt(0).toUpperCase() + info.weather.slice(1)}
                </div>
              </div>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
