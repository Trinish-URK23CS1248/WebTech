const express = require("express");
const router = express.Router();
const WeatherReport = require("../models/WeatherReport");

// GET /api/reports/viewAll
router.get("/viewAll", async (req, res) => {
  try {
    const reports = await WeatherReport.find().sort({ date: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/reports/addNew
router.post("/addNew", async (req, res) => {
  try {
    const { city, country, date, temperatureC, humidity, windSpeedKph, description } = req.body;
    const newReport = new WeatherReport({ city, country, date, temperatureC, humidity, windSpeedKph, description });
    await newReport.save();
    res.json({ status: "Data Saved Successfully" });
  } catch (err) {
    res.status(400).json({ status: err.message });
  }
});

// POST /api/reports/delete
router.post("/delete", async (req, res) => {
  const { id } = req.body;
  try {
    await WeatherReport.findByIdAndDelete(id);
    res.json({ status: "Report deleted successfully" });
  } catch (err) {
    res.status(500).json({ status: "Error deleting report" });
  }
});

module.exports = router;
