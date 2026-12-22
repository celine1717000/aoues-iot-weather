const axios = require("axios");

async function fetchWeather() {
  const response = await axios.get(
    "https://api.open-meteo.com/v1/forecast",
    {
      params: {
        latitude: 36.75,
        longitude: 3.06,
        current: "temperature_2m,relative_humidity_2m",
        timezone: "auto"
      }
    }
  );

  const current = response.data.current;

  return {
    temperature: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    timestamp: new Date(current.time)
  };
}

module.exports = fetchWeather;
