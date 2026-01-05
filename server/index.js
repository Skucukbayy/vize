require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const apiRoutes = require('./routes/api');
const { initDatabase } = require('./database');
const { initTelegramBot } = require('./telegram');
const { startScheduler } = require('./scheduler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from root directory
app.use(express.static(path.join(__dirname, '..')));

// API Routes
app.use('/api', apiRoutes);

// SPA fallback - serve index.html for any non-API routes
app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
        res.sendFile(path.join(__dirname, '..', 'index.html'));
    }
});

// Initialize and start server
async function startServer() {
    try {
        // Initialize database
        await initDatabase();
        console.log('✅ Database initialized');

        // Initialize Telegram bot (if token is provided)
        if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_BOT_TOKEN !== 'your_token_here') {
            await initTelegramBot();
            console.log('✅ Telegram bot initialized');

            // Start scheduler for periodic scanning
            startScheduler();
            console.log('✅ Scheduler started');
        } else {
            console.log('⚠️ Telegram bot token not configured - running in demo mode');
        }

        // Start Express server
        app.listen(PORT, () => {
            console.log(`🚀 Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}

startServer();
