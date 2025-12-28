# Weather & Currency Web App

## Project Overview
This project is a simple web application that fetches **real-time weather data** and **currency information** for any city.  
All external API calls are handled **server-side** to ensure security and clean architecture.

**Core Features:**
- Server-side fetching of weather data from OpenWeather API
- Server-side fetching of currency exchange rates from ExchangeRate API
- Responsive and user-friendly frontend interface

---

## Technologies Used
- **Backend:** Node.js, Express.js, Axios
- **Frontend:** HTML, CSS, JavaScript
- **Environment Variables:** dotenv
- **APIs:**
  - [OpenWeather API](https://openweathermap.org/api)
  - [ExchangeRate API](https://www.exchangerate-api.com/)

---

## Installation & Setup

1. Clone this repository:
git clone <YOUR_REPOSITORY_URL>
Install dependencies:
npm install
Start the server:
npm start


Usage
1.Enter the city name in the input box.
2.Click the "Get Data" button.
3.The app will display:
Weather data: temperature, feels-like temperature, description, wind speed, country, and rain volume (last 3 hours)
Currency data: currency code and USD exchange rate

assignment_2back/
├─ server.js
├─ .env
├─ routes/
│  ├─ weather.js
│  └─ currency.js
├─ services/
│  ├─ weatherService.js
│  └─ currencyService.js
├─ public/
│  ├─ index.html
│  ├─ style.css
│  └─ script.js
├─ package.json
└─ README.md

Explanation:

server.js: Main server file
routes/: API routes
services/: Handles external API requests
public/: Frontend files
.env: Stores API keys securely

Design Decisions

All API requests are server-side to hide API keys and improve security.
Frontend fetches data from internal API endpoints only.
Responsive design implemented using CSS media queries.
Clean and organized project structure for maintainability



Notes

The app works in real-time and updates data on every request.
Supports all cities recognized by OpenWeather API.
Currency exchange rates are based on USD as the base currency.

License
This project is for educational purposes only.