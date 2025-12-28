const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const weatherRoute = require("./routes/weather");
const currencyRoute = require("./routes/currency");

app.use("/api/weather", weatherRoute);
app.use("/api/currency", currencyRoute);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
