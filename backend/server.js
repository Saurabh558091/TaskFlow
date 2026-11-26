
    const express = require("express");
    const cors = require("cors");
    const dotenv = require("dotenv");
    const connectDB = require("./config/db");
    const authRoutes = require("./routes/authRoutes");
    const taskRoutes = require("./routes/taskRoutes");

    // Load environment variables
    dotenv.config();

    const app = express();
    const PORT = process.env.PORT || 5000;

    // CORS Configuration
    // Request checking
    app.use((req, res, next) => {
    console.log("REQUEST:", req.method, req.url);
    console.log("ORIGIN:", req.headers.origin);
    next();
    });

    // Allow CORS during local development
    app.use(cors());

    // Body Parser
    app.use(express.json());

    // Home Route
    app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "TaskFlow API is running",
    });
    });

    // Health Check Route
    app.get("/health", (req, res) => {
    res.json({
        success: true,
        message: "Server is healthy",
    });
    });

    // Authentication Routes
    app.use("/api/auth", authRoutes);
    app.use("/api/tasks", taskRoutes);

    // Connect Database and Start Server
    const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
        console.log(`TaskFlow server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log("Server startup failed:", error.message);
        process.exit(1);
    }
    };

    startServer();
