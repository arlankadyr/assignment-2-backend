const axios = require("axios");

async function getCurrencyByCountry(countryCode) {
  const response = await axios.get(
    `https://v6.exchangerate-api.com/v6/${process.env.EXCHANGE_API_KEY}/latest/USD`
  );

  const rates = response.data.conversion_rates;

  const countryCurrencyMap = {
    KZ: "KZT",
    US: "USD",
    RU: "RUB",
    EU: "EUR"
  };

  const currency = countryCurrencyMap[countryCode] || "USD";

  return {
    currency,
    usd_rate: rates[currency]
  };
}

module.exports = { getCurrencyByCountry };
