const TelegramBot = require('node-telegram-bot-api');
const { appointmentQueries, sourceQueries } = require('./database');

let bot = null;

// Country name to key mapping (Turkish to English)
const COUNTRY_NAME_MAP = {
    'abd': 'usa',
    'amerika': 'usa',
    'us': 'usa',
    'usa': 'usa',
    'ingiltere': 'uk',
    'birleşik krallık': 'uk',
    'uk': 'uk',
    'almanya': 'germany',
    'germany': 'germany',
    'fransa': 'france',
    'france': 'france',
    'ispanya': 'spain',
    'spain': 'spain',
    'italya': 'italy',
    'italy': 'italy',
    'yunanistan': 'greece',
    'greece': 'greece',
    'kanada': 'canada',
    'canada': 'canada',
    'avustralya': 'australia',
    'australia': 'australia',
    'schengen': 'schengen',
    'şengen': 'schengen'
};

// City names to validate
const VALID_CITIES = ['ankara', 'istanbul', 'izmir', 'antalya', 'bursa', 'gaziantep'];

// Visa type mapping
const VISA_TYPE_MAP = {
    'turist': 'tourist',
    'tourist': 'tourist',
    'b1': 'business',
    'b2': 'tourist',
    'b1/b2': 'tourist',
    'öğrenci': 'student',
    'student': 'student',
    'f1': 'student',
    'iş': 'business',
    'business': 'business',
    'transit': 'transit',
    'aile': 'family',
    'family': 'family'
};

// Initialize Telegram Bot
function initTelegramBot() {
    const token = process.env.TELEGRAM_BOT_TOKEN;

    if (!token || token === 'your_token_here') {
        console.log('⚠️ Telegram bot token not configured');
        return null;
    }

    // Create bot instance (polling mode for development, webhook for production)
    bot = new TelegramBot(token, { polling: true });

    // Handle incoming messages
    bot.on('message', handleMessage);

    // Handle errors
    bot.on('error', (error) => {
        console.error('Telegram bot error:', error);
    });

    bot.on('polling_error', (error) => {
        console.error('Telegram polling error:', error.code);
    });

    console.log('🤖 Telegram bot initialized');
    return bot;
}

// Handle incoming messages
async function handleMessage(msg) {
    const chatId = msg.chat.id;
    const text = msg.text;

    if (!text) return;

    console.log(`📩 Received message from ${msg.chat.title || chatId}: ${text.substring(0, 100)}...`);

    // Try to parse appointment information from message
    const appointment = parseAppointmentFromMessage(text, msg);

    if (appointment) {
        try {
            // Check if already exists
            const existing = appointmentQueries.exists(
                appointment.country,
                appointment.city,
                appointment.date,
                appointment.visa_type
            );

            if (!existing) {
                const created = appointmentQueries.create(appointment);
                console.log(`✅ New appointment saved: ${appointment.country} - ${appointment.city} - ${appointment.date}`);

                // Optionally reply to confirm (if in private chat with bot)
                if (msg.chat.type === 'private') {
                    bot.sendMessage(chatId, `✅ Randevu kaydedildi!\n\n🌍 Ülke: ${appointment.country}\n🏙️ Şehir: ${appointment.city}\n📅 Tarih: ${appointment.date}`);
                }
            }
        } catch (error) {
            console.error('Error saving appointment:', error);
        }
    }
}

// Parse appointment information from message text
function parseAppointmentFromMessage(text, msg) {
    const lowerText = text.toLowerCase();

    // Try to find country
    let country = null;
    for (const [key, value] of Object.entries(COUNTRY_NAME_MAP)) {
        if (lowerText.includes(key)) {
            country = value;
            break;
        }
    }

    if (!country) return null;

    // Try to find city
    let city = null;
    for (const validCity of VALID_CITIES) {
        if (lowerText.includes(validCity)) {
            city = validCity.charAt(0).toUpperCase() + validCity.slice(1);
            // Special case for Istanbul
            if (city === 'Istanbul') city = 'İstanbul';
            if (city === 'Izmir') city = 'İzmir';
            break;
        }
    }

    // Default to İstanbul if not found
    if (!city) city = 'İstanbul';

    // Try to find date (various formats)
    const date = extractDate(text);
    if (!date) return null;

    // Try to find visa type
    let visaType = 'tourist'; // Default
    for (const [key, value] of Object.entries(VISA_TYPE_MAP)) {
        if (lowerText.includes(key)) {
            visaType = value;
            break;
        }
    }

    return {
        country,
        city,
        date,
        visa_type: visaType,
        source: msg.chat.title || 'Telegram',
        telegram_message_id: `${msg.chat.id}_${msg.message_id}`,
        notes: ''
    };
}

// Extract date from text
function extractDate(text) {
    // Various date formats to try
    const patterns = [
        // DD.MM.YYYY or DD/MM/YYYY
        /(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})/,
        // YYYY-MM-DD
        /(\d{4})-(\d{1,2})-(\d{1,2})/,
        // Turkish month names
        /(\d{1,2})\s*(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)\s*(\d{4})?/i
    ];

    const monthMap = {
        'ocak': '01', 'şubat': '02', 'mart': '03', 'nisan': '04',
        'mayıs': '05', 'haziran': '06', 'temmuz': '07', 'ağustos': '08',
        'eylül': '09', 'ekim': '10', 'kasım': '11', 'aralık': '12'
    };

    // Try DD.MM.YYYY
    let match = text.match(patterns[0]);
    if (match) {
        const day = match[1].padStart(2, '0');
        const month = match[2].padStart(2, '0');
        const year = match[3];
        return `${year}-${month}-${day}`;
    }

    // Try YYYY-MM-DD
    match = text.match(patterns[1]);
    if (match) {
        const year = match[1];
        const month = match[2].padStart(2, '0');
        const day = match[3].padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    // Try Turkish month names
    match = text.match(patterns[2]);
    if (match) {
        const day = match[1].padStart(2, '0');
        const month = monthMap[match[2].toLowerCase()];
        const year = match[3] || new Date().getFullYear().toString();
        return `${year}-${month}-${day}`;
    }

    return null;
}

// Get bot instance
function getBot() {
    return bot;
}

// Send notification to a chat
async function sendNotification(chatId, message) {
    if (!bot) return;

    try {
        await bot.sendMessage(chatId, message, { parse_mode: 'HTML' });
    } catch (error) {
        console.error('Error sending notification:', error);
    }
}

module.exports = {
    initTelegramBot,
    getBot,
    sendNotification,
    parseAppointmentFromMessage,
    extractDate
};
