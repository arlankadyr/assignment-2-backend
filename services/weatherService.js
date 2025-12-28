const axios = require("axios");

const API_URL = "https://api.openweathermap.org/data/2.5/weather";

async function getWeatherByCity(city) {
  const response = await axios.get(API_URL, {
    params: {
      q: city,
      appid: process.env.OPENWEATHER_API_KEY,
      units: "metric"
    }
  });

  const data = response.data;

  return {
    temperature: data.main.temp,
    description: data.weather[0].description,
    coordinates: {
      lat: data.coord.lat,
      lon: data.coord.lon
    },
    feels_like: data.main.feels_like,
    wind_speed: data.wind.speed,
    country: data.sys.country,
    rain_3h: data.rain && data.rain["3h"] ? data.rain["3h"] : 0
  };
}

module.exports = { getWeatherByCity };
