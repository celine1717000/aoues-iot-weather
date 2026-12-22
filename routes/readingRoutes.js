
const express = require("express");
const Reading = require("../models/Reading");
const fetchWeather = require("../utils/fetchWeather");

const router = express.Router();

// Récupérer la météo et l'enregistrer dans MongoDB
router.post("/readings/fetch-now", async (req, res) => {
  try {
    const weather = await fetchWeather();

    if (
      weather.temperature === undefined ||
      weather.humidity === undefined
    ) {
      throw new Error("Weather data is missing.");
    }

    const reading = await Reading.create(weather);

    console.log("Weather saved:", reading);

    res.status(201).json({
      message: "Weather data saved successfully.",
      data: reading
    });

  } catch (error) {
    console.error("FETCH ERROR:", error);

    res.status(502).json({
      message: "Fetch failed.",
      error: error.message,
      details: error.response?.data || null
    });
  }
});

// Récupérer la dernière mesure
router.get("/readings/current", async (req, res) => {
  try {
    const reading = await Reading.findOne().sort({ timestamp: -1 });
    res.json(reading);
  } catch (error) {
    console.error("CURRENT ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// Récupérer les mesures des dernières 24 heures
router.get("/readings/last24", async (req, res) => {
  try {
    const since = new Date(Date.now() - 86400000);

    const readings = await Reading.find({
      timestamp: { $gte: since }
    }).sort({ timestamp: -1 });

    res.json(readings);
  } catch (error) {
    console.error("LAST24 ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// Récupérer toutes les mesures
router.get("/readings", async (req, res) => {
  try {
    const readings = await Reading.find().sort({ timestamp: -1 });
    res.json(readings);
  } catch (error) {
    console.error("READINGS ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// Supprimer une mesure
router.delete("/readings/:id", async (req, res) => {
  try {
    await Reading.findByIdAndDelete(req.params.id);
    res.json({ message: "Reading deleted." });
  } catch (error) {
    console.error("DELETE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
