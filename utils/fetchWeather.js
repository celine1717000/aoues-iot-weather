
const axios = require("axios");

async function fetchWeather() {
  const response = await axios.get(
    "https://api.weatherapi.com/v1/current.json",
    {
      params: {
        key: process.env.WEATHERAPI_KEY,
        q: "Algiers",
        aqi: "no"
      },
      timeout: 15000
    }
  );

  const current = response.data.current;

  return {
    temperature: current.temp_c,
    humidity: current.humidity,
    timestamp: new Date(current.last_updated)
  };
}

module.exports = fetchWeather;
