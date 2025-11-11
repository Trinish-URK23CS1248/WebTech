const mongoose = require("mongoose");

const weatherSchema = new mongoose.Schema({
  city: { type: String, required: true },
  country: { type: String, required: true },
  date: { type: Date, required: true },
  temperatureC: { type: Number, required: true },
  humidity: { type: Number },
  windSpeedKph: { type: Number },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("WeatherReport", weatherSchema, "weather_reports");
