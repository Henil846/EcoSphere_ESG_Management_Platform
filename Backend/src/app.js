const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const environmentalRoutes = require("./routes/environmental.routes");

const app = express();

// Middleware
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(cors({
  origin: allowedOrigins,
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
