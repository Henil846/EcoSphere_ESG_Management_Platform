const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const environmentalRoutes = require("./routes/environmental.routes");

const app = express();

// Middleware
app.use(cors({
  origin: true,  // Allow all origins — required for Vercel → Railway connection
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/environmental", environmentalRoutes);
app.use("/api/data", require("./routes/api.routes"));

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: "mysql" });
});

module.exports = app;
