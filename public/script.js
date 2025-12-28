const btn = document.getElementById("btn");
const weatherDiv = document.getElementById("weather");
const currencyDiv = document.getElementById("currency");

btn.addEventListener("click", async () => {
  const city = document.getElementById("cityInput").value;
  if (!city) return;

  weatherDiv.innerHTML = "Loading...";
  currencyDiv.innerHTML = "";

  const weatherRes = await fetch(`/api/weather?city=${city}`);
  const weather = await weatherRes.json();

  weatherDiv.innerHTML = `
    <h3>Weather</h3>
    <p>Temperature: ${weather.temperature} °C</p>
    <p>Feels like: ${weather.feels_like} °C</p>
    <p>Description: ${weather.description}</p>
    <p>Wind: ${weather.wind_speed} m/s</p>
    <p>Country: ${weather.country}</p>
    <p>Rain (3h): ${weather.rain_3h} mm</p>
  `;

  const currencyRes = await fetch(`/api/currency?country=${weather.country}`);
  const currency = await currencyRes.json();

  currencyDiv.innerHTML = `
    <h3>Currency</h3>
    <p>Currency: ${currency.currency}</p>
    <p>1 USD = ${currency.usd_rate}</p>
  `;
});
