const express = require("express");
const { getWeatherByCity } = require("../services/weatherService");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const city = req.query.city;
    if (!city) {
      return res.status(400).json({ error: "City is required" });
    }

    const weather = await getWeatherByCity(city);
    res.json(weather);
  } catch (error) {
  console.error(error.response?.data || error.message);
  res.status(500).json({ error: "Failed to fetch weather data" });
}

});

module.exports = router;
