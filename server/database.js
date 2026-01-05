const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

let db = null;
const DB_PATH = path.join(__dirname, 'visa_tracker.db');

// Initialize database and create tables
async function initDatabase() {
    const SQL = await initSqlJs();

    // Try to load existing database
    try {
        if (fs.existsSync(DB_PATH)) {
            const fileBuffer = fs.readFileSync(DB_PATH);
            db = new SQL.Database(fileBuffer);
            console.log('📂 Loaded existing database');
        } else {
            db = new SQL.Database();
            console.log('📂 Created new database');
        }
    } catch (error) {
        console.error('Error loading database:', error);
        db = new SQL.Database();
    }

    // Create appointments table
    db.run(`
        CREATE TABLE IF NOT EXISTS appointments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            country TEXT NOT NULL,
            city TEXT NOT NULL,
            date TEXT NOT NULL,
            visa_type TEXT NOT NULL,
            source TEXT,
            notes TEXT,
            telegram_message_id TEXT,
            created_at TEXT DEFAULT (datetime('now')),
            updated_at TEXT DEFAULT (datetime('now'))
        )
    `);

    // Create sources table for tracking Telegram channels
    db.run(`
        CREATE TABLE IF NOT EXISTS sources (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            type TEXT NOT NULL,
            channel_id TEXT,
            url TEXT,
            is_active INTEGER DEFAULT 1,
            last_checked TEXT,
            created_at TEXT DEFAULT (datetime('now'))
        )
    `);

    // Create indexes
    db.run(`CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(date)`);
    db.run(`CREATE INDEX IF NOT EXISTS idx_appointments_country ON appointments(country)`);

    // Insert default sources if empty
    const sourceCount = db.exec('SELECT COUNT(*) as count FROM sources')[0];
    if (!sourceCount || sourceCount.values[0][0] === 0) {
        insertDefaultSources();
    }

    // Save database
    saveDatabase();

    return db;
}

// Save database to file
function saveDatabase() {
    if (!db) return;
    try {
        const data = db.export();
        const buffer = Buffer.from(data);
        fs.writeFileSync(DB_PATH, buffer);
    } catch (error) {
        console.error('Error saving database:', error);
    }
}

// Insert default Telegram sources
function insertDefaultSources() {
    const sources = [
        { name: 'Visa Catcher Bot', type: 'telegram', channel_id: '@visacatcher_bot', url: 'https://t.me/visacatcher_bot' },
        { name: 'Visard Bot', type: 'telegram', channel_id: '@visard_bot', url: 'https://t.me/visard_bot' },
        { name: 'VisasBot', type: 'telegram', channel_id: '@visasbot', url: 'https://t.me/visasbot' },
        { name: 'Schengen Türkiye', type: 'telegram', channel_id: '@schengenvizesi', url: 'https://t.me/schengenvizesi' },
        { name: 'İtalya Vize Takip', type: 'telegram', channel_id: '@italyavize', url: 'https://t.me/italyavize' },
        { name: 'İspanya Vize Takip', type: 'telegram', channel_id: '@ispanyavize', url: 'https://t.me/ispanyavize' },
        { name: 'Fransa Vize Takip', type: 'telegram', channel_id: '@fransavize', url: 'https://t.me/fransavize' },
        { name: 'Yunanistan Vize Takip', type: 'telegram', channel_id: '@yunanistanvize', url: 'https://t.me/yunanistanvize' }
    ];

    sources.forEach(source => {
        db.run(`INSERT INTO sources (name, type, channel_id, url) VALUES (?, ?, ?, ?)`,
            [source.name, source.type, source.channel_id, source.url]);
    });
    saveDatabase();
}

// Get database instance
function getDb() {
    if (!db) {
        throw new Error('Database not initialized. Call initDatabase() first.');
    }
    return db;
}

// Helper to run SELECT and get results
function queryAll(sql, params = []) {
    const result = db.exec(sql, params);
    if (!result.length) return [];

    const columns = result[0].columns;
    return result[0].values.map(row => {
        const obj = {};
        columns.forEach((col, i) => obj[col] = row[i]);
        return obj;
    });
}

// Helper to get single row
function queryOne(sql, params = []) {
    const results = queryAll(sql, params);
    return results[0] || null;
}

// Appointment CRUD operations
const appointmentQueries = {
    getAll: () => {
        return queryAll('SELECT * FROM appointments ORDER BY date ASC');
    },

    getById: (id) => {
        return queryOne(`SELECT * FROM appointments WHERE id = ${id}`);
    },

    getByCountry: (country) => {
        return queryAll(`SELECT * FROM appointments WHERE country = '${country}' ORDER BY date ASC`);
    },

    getUpcoming: (days = 90) => {
        return queryAll(`
            SELECT * FROM appointments 
            WHERE date >= date('now') 
            AND date <= date('now', '+${days} days')
            ORDER BY date ASC
        `);
    },

    create: (appointment) => {
        db.run(`
            INSERT INTO appointments (country, city, date, visa_type, source, notes, telegram_message_id)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [
            appointment.country,
            appointment.city,
            appointment.date,
            appointment.visa_type,
            appointment.source || null,
            appointment.notes || null,
            appointment.telegram_message_id || null
        ]);
        saveDatabase();

        const lastId = db.exec('SELECT last_insert_rowid()')[0].values[0][0];
        return { id: lastId, ...appointment };
    },

    update: (id, appointment) => {
        db.run(`
            UPDATE appointments 
            SET country = ?, city = ?, date = ?, visa_type = ?, source = ?, notes = ?, updated_at = datetime('now')
            WHERE id = ?
        `, [
            appointment.country,
            appointment.city,
            appointment.date,
            appointment.visa_type,
            appointment.source,
            appointment.notes,
            id
        ]);
        saveDatabase();
        return { id, ...appointment };
    },

    delete: (id) => {
        db.run(`DELETE FROM appointments WHERE id = ${id}`);
        saveDatabase();
        return { changes: 1 };
    },

    getStats: () => {
        const totalResult = db.exec('SELECT COUNT(*) as count FROM appointments');
        const total = totalResult.length ? totalResult[0].values[0][0] : 0;

        const byCountry = queryAll('SELECT country, COUNT(*) as count FROM appointments GROUP BY country');
        const nearest = queryOne(`SELECT * FROM appointments WHERE date >= date('now') ORDER BY date ASC LIMIT 1`);
        const lastUpdatedResult = db.exec('SELECT MAX(updated_at) as last_update FROM appointments');
        const lastUpdated = lastUpdatedResult.length ? lastUpdatedResult[0].values[0][0] : null;

        return {
            total,
            byCountry,
            nearest,
            lastUpdated
        };
    },

    exists: (country, city, date, visa_type) => {
        return queryOne(`
            SELECT id FROM appointments 
            WHERE country = '${country}' AND city = '${city}' AND date = '${date}' AND visa_type = '${visa_type}'
        `);
    }
};

// Source queries
const sourceQueries = {
    getAll: () => {
        return queryAll('SELECT * FROM sources WHERE is_active = 1');
    },

    updateLastChecked: (id) => {
        db.run(`UPDATE sources SET last_checked = datetime('now') WHERE id = ${id}`);
        saveDatabase();
    }
};

module.exports = {
    initDatabase,
    getDb,
    saveDatabase,
    appointmentQueries,
    sourceQueries
};
