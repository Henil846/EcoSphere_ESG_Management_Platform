const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/auth.routes");

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // Vite dev server default
  credentials: true,               // allow cookies to be sent
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: "mysql" });
});

module.exports = app;
