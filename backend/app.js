const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const authRoutes = require("./routes/authRoutes");
const documentTypeRoutes = require("./routes/documentTypeRoutes");
const verificationCaseRoutes = require("./routes/verificationCaseRoutes");
const documentRoutes = require("./routes/documentRoutes");

const app = express();

// Security middleware
app.use(helmet());


app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true
}));

// Request limits
app.use(express.json({ limit: "10mb" }));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use("/api", limiter);
app.use("/api/auth", authRoutes);
app.use("/api/document-types", documentTypeRoutes);
app.use("/api/verification-cases", verificationCaseRoutes);
app.use("/api/documents", documentRoutes);

// Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Verity API is running!",
        status: "healthy"
    });
});

module.exports = app;