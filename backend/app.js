const express = require("express");
const cors = require("cors");
const authRouter = require("./routes/auth.routes")
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Freelance Platform API is running 🚀" });
});

// Example route placeholder
app.use("/api/auth", authRouter);

// Global error handler (optionnel mais pro)
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    message: err.message || "Server Error",
  });
});

module.exports = app;
