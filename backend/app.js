const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const authRoutes = require("./routes/authRoutes");
const documentTypeRoutes = require("./routes/documentTypeRoutes");
const verificationCaseRoutes = require("./routes/verificationCaseRoutes");
const documentRoutes = require("./routes/documentRoutes");
const teamRoutes = require("./routes/teamRoutes");
const organizationRoutes = require("./routes/organizationRoutes");

const app = express();

// Security middleware
app.use(helmet());


const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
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
app.use("/api/team", teamRoutes);
app.use("/api/organization", organizationRoutes);

// Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Verity API is running!",
        status: "healthy"
    });
});

module.exports = app;