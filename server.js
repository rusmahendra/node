require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
// const { connectRedis } = require("./config/redis");

const authRoutes = require("./routes/authRoutes");

const app = express();

/* =========================
   Middleware
========================= */

// Body parser (safe defaults)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger (debug only)
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.originalUrl}`);
  console.log("Body:", req.body);
  next();
});

/* =========================
   Routes
========================= */
app.use("/api/auth", authRoutes);

/* =========================
   Start Server
========================= */
async function startServer() {
  try {
    await connectDB();
    // await connectRedis();

    console.log("All Services Connected");

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log(`Server Running on Port ${PORT}`);
    });

  } catch (error) {
    console.log("Server Startup Error:", error);
    process.exit(1);
  }
}

startServer();