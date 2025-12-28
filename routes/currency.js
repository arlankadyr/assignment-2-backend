const express = require("express");
const { getCurrencyByCountry } = require("../services/currencyService");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const country = req.query.country;

    if (!country) {
      return res.status(400).json({ error: "Country code is required" });
    }

    const data = await getCurrencyByCountry(country);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch currency data" });
  }
});

module.exports = router;
