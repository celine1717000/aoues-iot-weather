require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Reading = require("./models/Reading");
const fetchWeather = require("./utils/fetchWeather");
const readingRoutes = require("./routes/readingRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/api", readingRoutes);

async function fetchAndStore() {
  try {
    const weather = await fetchWeather();
    await Reading.create(weather);
    console.log("Automatic weather reading stored:", weather);
  } catch (error) {
    console.error("Automatic collection failed:", error.message);
  }
}

async function startServer() {
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is missing. Add it to your .env file or hosting environment variables.");
  }

  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB.");

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

  // Collect once at startup, then automatically every hour.
  await fetchAndStore();
  setInterval(fetchAndStore, 60 * 60 * 1000);
}

startServer().catch((error) => {
  console.error("Server startup failed:", error.message);
  process.exit(1);
});
