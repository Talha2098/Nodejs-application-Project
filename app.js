const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware (important for real apps)
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send(`
        <h1>🚀 Node.js App Deployed Successfully!</h1>
        <p>Status: Running on EC2 Server</p>
        <p>Version: 1.0.0</p>
    `);
});

// Health check route (DevOps standard)
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date(),
        environment: "production"
    });
});

// Simple API route
app.get("/api/message", (req, res) => {
    res.json({
        message: "Hello from Node.js backend!",
        success: true
    });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
});

