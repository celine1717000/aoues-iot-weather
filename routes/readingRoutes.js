const express = require("express");
const Reading = require("../models/Reading");
const fetchWeather = require("../utils/fetchWeather");

const router = express.Router();

router.post("/readings/fetch-now", async (req, res) => {
  try {
    const weather = await fetchWeather();
    const reading = await Reading.create(weather);
    res.status(201).json(reading);
  } catch (error) {
    res.status(502).json({ message: "Fetch failed." });
  }
});

router.get("/readings/current", async (req, res) => {
  const reading = await Reading.findOne().sort({ timestamp: -1 });
  res.json(reading);
});

router.get("/readings/last24", async (req, res) => {
  const since = new Date(Date.now() - 86400000);
  const readings = await Reading.find({
    timestamp: { $gte: since }
  }).sort({ timestamp: -1 });

  res.json(readings);
});

router.get("/readings", async (req, res) => {
  res.json(await Reading.find().sort({ timestamp: -1 }));
});

router.delete("/readings/:id", async (req, res) => {
  await Reading.findByIdAndDelete(req.params.id);
  res.json({ message: "Reading deleted." });
});

module.exports = router;
