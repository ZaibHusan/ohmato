import "dotenv/config";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import pinoHttp from "pino-http";
import { rateLimit } from "express-rate-limit";
import cookieParser from "cookie-parser";

import { CORS_ORIGINS } from "./config/cors.js";
import testRoutes from "./routes/test.routes.js";
import { adminAuthRoutes } from "./routes/admin-auth.router.js";
import { globalErrorHandling } from "./utils/globalErrr.handling.js";

const app = express();
const PORT = process.env.PORT || 7427;

// Security
app.disable("x-powered-by");
app.use(helmet());

app.use(pinoHttp());

app.use(cors({
    origin: CORS_ORIGINS,
    credentials: true,
}));

// General API rate limit
app.use("/api", rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
    standardHeaders: "draft-8",
    legacyHeaders: false,
}));

// Middleware
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

// Root route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Ohmato API ♥",
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Ohmato Backend Running",
    });
});

// Routes
app.use("/api", testRoutes);
app.use("/api/admin/auth", adminAuthRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

// Global error handler
app.use(globalErrorHandling);

app.listen(PORT, () => {
    console.log(`Ohmato Server running on port ${PORT}`);
});

export default app;