const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const reportsRouter = require("./routes/reports"); // we'll create this
const authRouter = require("./routes/auth");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB (local)
mongoose.connect("mongodb://localhost:27017")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// Test route
app.get("/", (req, res) => res.send("World Weather Report API"));

// Routes
app.use("/api/reports", reportsRouter);
app.use("/api/auth", authRouter);


// Start server
const PORT = process.env.PORT || 7000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
