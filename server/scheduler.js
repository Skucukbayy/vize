const cron = require('node-cron');
const { sourceQueries, appointmentQueries } = require('./database');

let schedulerActive = false;

// Start the scheduler
function startScheduler() {
    if (schedulerActive) {
        console.log('⚠️ Scheduler already running');
        return;
    }

    // Run every 5 minutes
    cron.schedule('*/5 * * * *', async () => {
        console.log('🔄 Running scheduled scan...');
        await runScan();
    });

    // Run initial scan on startup
    setTimeout(async () => {
        console.log('🔄 Running initial scan...');
        await runScan();
    }, 5000);

    schedulerActive = true;
    console.log('⏰ Scheduler started - scanning every 5 minutes');
}

// Run a scan cycle
async function runScan() {
    try {
        const sources = sourceQueries.getAll();
        console.log(`📡 Checking ${sources.length} sources...`);

        for (const source of sources) {
            try {
                // Update last checked time
                sourceQueries.updateLastChecked(source.id);
                console.log(`✓ Checked: ${source.name}`);
            } catch (error) {
                console.error(`Error checking source ${source.name}:`, error);
            }
        }

        // Log stats after scan
        const stats = appointmentQueries.getStats();
        console.log(`📊 Current stats: ${stats.total} appointments from ${stats.byCountry.length} countries`);

    } catch (error) {
        console.error('Error during scan:', error);
    }
}

// Clean old appointments (older than 30 days in the past)
async function cleanOldAppointments() {
    try {
        const { getDb } = require('./database');
        const db = getDb();

        const result = db.prepare(`
            DELETE FROM appointments 
            WHERE date < date('now', '-30 days')
        `).run();

        if (result.changes > 0) {
            console.log(`🧹 Cleaned ${result.changes} old appointments`);
        }
    } catch (error) {
        console.error('Error cleaning old appointments:', error);
    }
}

// Schedule daily cleanup at midnight
function startCleanupScheduler() {
    cron.schedule('0 0 * * *', async () => {
        console.log('🧹 Running daily cleanup...');
        await cleanOldAppointments();
    });
}

// Stop scheduler
function stopScheduler() {
    schedulerActive = false;
    console.log('⏹️ Scheduler stopped');
}

module.exports = {
    startScheduler,
    stopScheduler,
    runScan,
    cleanOldAppointments
};
