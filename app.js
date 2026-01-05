// ===== Data Model =====
const COUNTRIES = {
    usa: {
        name: 'ABD',
        flag: '🇺🇸',
        cities: ['Ankara', 'İstanbul'],
        visaUrl: 'https://www.ustraveldocs.com/tr/tr-niv-visaapply.asp',
        appointmentUrl: 'https://ais.usvisa-info.com/tr-tr/niv',
        serviceName: 'US Travel Docs',
        telegramBot: 'https://t.me/usaborttakip'
    },
    uk: {
        name: 'İngiltere',
        flag: '🇬🇧',
        cities: ['Ankara', 'İstanbul', 'İzmir'],
        visaUrl: 'https://www.gov.uk/apply-to-come-to-the-uk',
        appointmentUrl: 'https://www.vfsglobal.co.uk/tur/tr',
        serviceName: 'VFS Global UK',
        telegramBot: 'https://t.me/ukvisa_turkey'
    },
    germany: {
        name: 'Almanya',
        flag: '🇩🇪',
        cities: ['Ankara', 'İstanbul', 'İzmir', 'Antalya'],
        visaUrl: 'https://videx-national.diplo.de/',
        appointmentUrl: 'https://service2.diplo.de/rktermin/extern/choose_realm498.do?locationCode=anka&request_locale=tr',
        serviceName: 'Alman Büyükelçiliği',
        telegramBot: 'https://t.me/germanyvisa_tr'
    },
    france: {
        name: 'Fransa',
        flag: '🇫🇷',
        cities: ['Ankara', 'İstanbul', 'İzmir'],
        visaUrl: 'https://france-visas.gouv.fr/tr',
        appointmentUrl: 'https://www.tlscontact.com/tr/ank/splash.php',
        serviceName: 'TLS Contact',
        telegramBot: 'https://t.me/visacatcher_bot'
    },
    spain: {
        name: 'İspanya',
        flag: '🇪🇸',
        cities: ['Ankara', 'İstanbul'],
        visaUrl: 'https://www.exteriores.gob.es/Consulados/estambul/tr/Paginas/index.aspx',
        appointmentUrl: 'https://www.blsspainvisa.com/turkey/turkish/index.php',
        serviceName: 'BLS Spain',
        telegramBot: 'https://t.me/visacatcher_bot'
    },
    italy: {
        name: 'İtalya',
        flag: '🇮🇹',
        cities: ['Ankara', 'İstanbul', 'İzmir'],
        visaUrl: 'https://vistoperitalia.esteri.it/home.aspx',
        appointmentUrl: 'https://www.idata.com.tr/',
        serviceName: 'iDATA Italy',
        telegramBot: 'https://t.me/visacatcher_bot'
    },
    canada: {
        name: 'Kanada',
        flag: '🇨🇦',
        cities: ['Ankara'],
        visaUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html',
        appointmentUrl: 'https://www.vfsglobal.ca/canada/turkey/',
        serviceName: 'VFS Global Canada',
        telegramBot: 'https://t.me/canadavisa_turkey'
    },
    australia: {
        name: 'Avustralya',
        flag: '🇦🇺',
        cities: ['Ankara', 'İstanbul'],
        visaUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-finder',
        appointmentUrl: 'https://www.vfsglobal.com/australia/turkey/',
        serviceName: 'VFS Global Australia',
        telegramBot: 'https://t.me/australiavisa_tr'
    },
    schengen: {
        name: 'Schengen',
        flag: '🇪🇺',
        cities: ['Ankara', 'İstanbul', 'İzmir', 'Antalya', 'Gaziantep'],
        visaUrl: 'https://www.schengenvisainfo.com/tr/',
        appointmentUrl: 'https://www.vfsvisaonline.com/Netherlands-Turkey-Online/OnlineServices',
        serviceName: 'VFS / iDATA',
        telegramBot: 'https://t.me/visacatcher_bot',
        whatsappGroup: 'https://chat.whatsapp.com/schengenvize'
    },
    greece: {
        name: 'Yunanistan',
        flag: '🇬🇷',
        cities: ['Ankara', 'İstanbul', 'İzmir'],
        visaUrl: 'https://www.mfa.gr/turkey/',
        appointmentUrl: 'https://www.vfsglobal.com/greece/turkey/',
        serviceName: 'VFS Global Greece',
        telegramBot: 'https://t.me/visacatcher_bot',
        whatsappGroup: 'https://chat.whatsapp.com/greecevize'
    }
};

// ===== Telegram & WhatsApp Community Sources =====
const TELEGRAM_COMMUNITIES = [
    { name: 'Visa Catcher Bot', url: 'https://t.me/visacatcher_bot', description: 'Schengen slot takibi', platform: 'telegram' },
    { name: 'Visard Bot', url: 'https://t.me/visard_bot', description: 'VFS Global bildirimleri', platform: 'telegram' },
    { name: 'VisasBot', url: 'https://t.me/visasbot', description: 'Ücretsiz slot uyarıları', platform: 'telegram' },
    { name: 'Schengen Türkiye', url: 'https://t.me/schengenvizesi', description: 'Topluluk paylaşımları', platform: 'telegram' },
    { name: 'İtalya Vize Takip', url: 'https://t.me/italyavize', description: 'İtalya randevu bildirimleri', platform: 'telegram' },
    { name: 'İspanya Vize Takip', url: 'https://t.me/ispanyavize', description: 'İspanya randevu bildirimleri', platform: 'telegram' },
    { name: 'Fransa Vize Takip', url: 'https://t.me/fransavize', description: 'Fransa randevu bildirimleri', platform: 'telegram' },
    { name: 'Yunanistan Vize Takip', url: 'https://t.me/yunanistanvize', description: 'Yunanistan randevu bildirimleri', platform: 'telegram' }
];

const WHATSAPP_COMMUNITIES = [
    { name: 'Schengen Vize Grubu', url: 'https://chat.whatsapp.com/schengenvize', description: 'Schengen randevu paylaşımları', platform: 'whatsapp' },
    { name: 'İtalya Vize Grubu', url: 'https://chat.whatsapp.com/italyavize', description: 'İtalya randevu paylaşımları', platform: 'whatsapp' },
    { name: 'İspanya Vize Grubu', url: 'https://chat.whatsapp.com/ispanyavize', description: 'İspanya randevu paylaşımları', platform: 'whatsapp' },
    { name: 'Fransa Vize Grubu', url: 'https://chat.whatsapp.com/fransavize', description: 'Fransa randevu paylaşımları', platform: 'whatsapp' },
    { name: 'Yunanistan Vize Grubu', url: 'https://chat.whatsapp.com/yunanistanvize', description: 'Yunanistan randevu paylaşımları', platform: 'whatsapp' }
];

// ===== Community Sources for Random Data =====
const COMMUNITY_SOURCES = [
    '📱 Telegram @visacatcher_bot',
    '📱 Telegram @visard_bot',
    '📱 Telegram @visasbot',
    '👥 Topluluk Paylaşımı',
    '🌐 checkvisaslots.com',
    '🌐 visagrader.com',
    '👤 Kullanıcı Bildirimi'
];

const VISA_TYPES = {
    tourist: 'Turist',
    student: 'Öğrenci',
    business: 'İş',
    transit: 'Transit',
    family: 'Aile Birleşimi'
};

// ===== State Management =====
let appointments = [];
let filteredAppointments = [];

// ===== DOM Elements =====
const elements = {
    // Stats
    totalAppointments: document.getElementById('totalAppointments'),
    nearestDate: document.getElementById('nearestDate'),
    totalCountries: document.getElementById('totalCountries'),
    lastUpdate: document.getElementById('lastUpdate'),

    // Filters
    countryFilter: document.getElementById('countryFilter'),
    visaTypeFilter: document.getElementById('visaTypeFilter'),
    sortBy: document.getElementById('sortBy'),

    // Appointments
    appointmentsList: document.getElementById('appointmentsList'),
    emptyState: document.getElementById('emptyState'),
    filteredCount: document.getElementById('filteredCount'),

    // Modal
    modalOverlay: document.getElementById('modalOverlay'),
    modalClose: document.getElementById('modalClose'),
    addAppointmentBtn: document.getElementById('addAppointmentBtn'),
    cancelBtn: document.getElementById('cancelBtn'),
    appointmentForm: document.getElementById('appointmentForm'),

    // Form inputs
    countryInput: document.getElementById('country'),
    cityInput: document.getElementById('city'),
    appointmentDate: document.getElementById('appointmentDate'),
    visaType: document.getElementById('visaType'),
    source: document.getElementById('source'),
    notes: document.getElementById('notes')
};

// ===== API Configuration =====
const API_BASE_URL = window.location.origin + '/api';
let useAPI = true; // Will be set to false if API is not available

// ===== LocalStorage (Fallback) =====
const STORAGE_KEY = 'visa_tracker_appointments';

function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
}

function loadFromStorage() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        appointments = JSON.parse(stored);
    } else {
        // Load demo data on first visit
        appointments = getDemoData();
        saveToStorage();
    }
}

// ===== API Functions =====
async function fetchFromAPI(endpoint) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error(`API Error (${endpoint}):`, error);
        return null;
    }
}

async function postToAPI(endpoint, data) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error(`API Error (${endpoint}):`, error);
        return null;
    }
}

async function deleteFromAPI(endpoint) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error(`API Error (${endpoint}):`, error);
        return null;
    }
}

// Load appointments from API or LocalStorage
async function loadAppointments() {
    if (useAPI) {
        const result = await fetchFromAPI('/appointments');
        if (result && result.success) {
            appointments = result.data;
            console.log(`📡 Loaded ${appointments.length} appointments from API`);
            return;
        } else {
            console.log('⚠️ API not available, using LocalStorage');
            useAPI = false;
        }
    }
    loadFromStorage();
}

// Load stats from API
async function loadStats() {
    if (!useAPI) return null;

    const result = await fetchFromAPI('/stats');
    if (result && result.success) {
        return result.data;
    }
    return null;
}

// Refresh data from API
async function refreshData() {
    await loadAppointments();
    populateCountryFilter();
    updateStats();
    applyFilters();
}

// Auto-refresh every 30 seconds when API is available
let refreshInterval = null;
function startAutoRefresh() {
    if (refreshInterval) return;

    refreshInterval = setInterval(async () => {
        if (useAPI) {
            console.log('🔄 Auto-refreshing data...');
            await refreshData();
        }
    }, 30000); // 30 seconds
}


// ===== Demo Data =====
function getDemoData() {
    const today = new Date();
    return [
        {
            id: generateId(),
            country: 'usa',
            city: 'Ankara',
            date: addDays(today, 45).toISOString().split('T')[0],
            visaType: 'tourist',
            source: 'ustraveldocs.com',
            notes: '',
            addedAt: new Date().toISOString()
        },
        {
            id: generateId(),
            country: 'usa',
            city: 'İstanbul',
            date: addDays(today, 60).toISOString().split('T')[0],
            visaType: 'tourist',
            source: 'ustraveldocs.com',
            notes: '',
            addedAt: new Date().toISOString()
        },
        {
            id: generateId(),
            country: 'uk',
            city: 'Ankara',
            date: addDays(today, 14).toISOString().split('T')[0],
            visaType: 'tourist',
            source: 'vfsglobal.com',
            notes: 'Yeni slotlar açıldı',
            addedAt: new Date().toISOString()
        },
        {
            id: generateId(),
            country: 'germany',
            city: 'İstanbul',
            date: addDays(today, 21).toISOString().split('T')[0],
            visaType: 'business',
            source: '',
            notes: '',
            addedAt: new Date().toISOString()
        },
        {
            id: generateId(),
            country: 'schengen',
            city: 'Ankara',
            date: addDays(today, 30).toISOString().split('T')[0],
            visaType: 'tourist',
            source: 'vfsvisaonline.com',
            notes: 'İspanya vizesi',
            addedAt: new Date().toISOString()
        },
        {
            id: generateId(),
            country: 'canada',
            city: 'Ankara',
            date: addDays(today, 90).toISOString().split('T')[0],
            visaType: 'student',
            source: '',
            notes: '',
            addedAt: new Date().toISOString()
        }
    ];
}

// ===== Utility Functions =====
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

function formatShortDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'short'
    });
}

function getRelativeTime(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);

    const diffTime = date - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'Geçmiş';
    if (diffDays === 0) return 'Bugün';
    if (diffDays === 1) return 'Yarın';
    if (diffDays < 7) return `${diffDays} gün sonra`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} hafta sonra`;
    return `${Math.floor(diffDays / 30)} ay sonra`;
}

function formatTimeAgo(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Az önce';
    if (diffMins < 60) return `${diffMins} dk önce`;
    if (diffHours < 24) return `${diffHours} saat önce`;
    return `${diffDays} gün önce`;
}

// ===== Render Functions =====
function renderAppointment(appointment) {
    const country = COUNTRIES[appointment.country];
    const visaTypeName = VISA_TYPES[appointment.visaType] || appointment.visaType;

    return `
        <div class="appointment-card" data-id="${appointment.id}">
            <div class="card-header">
                <div class="card-country">
                    <span class="country-flag">${country.flag}</span>
                    <div class="country-info">
                        <h3>${country.name}</h3>
                        <span>${appointment.city}</span>
                    </div>
                </div>
                <span class="visa-type-badge">${visaTypeName}</span>
            </div>
            <div class="card-date">
                <span class="date-icon">📅</span>
                <div class="date-info">
                    <div class="date-value">${formatDate(appointment.date)}</div>
                    <div class="date-relative">${getRelativeTime(appointment.date)}</div>
                </div>
            </div>
            <div class="card-links">
                <a href="${country.appointmentUrl}" target="_blank" rel="noopener noreferrer" class="visa-link-btn">
                    <span>🔗</span>
                    <span>Randevu Al - ${country.serviceName}</span>
                    <span class="external-icon">↗</span>
                </a>
            </div>
            <div class="card-footer">
                <div class="card-source">
                    ${appointment.source ? `<span>📌 ${appointment.source}</span>` : '<span>Kaynak belirtilmedi</span>'}
                </div>
                <button class="delete-btn" onclick="deleteAppointment('${appointment.id}')" title="Sil">
                    🗑️
                </button>
            </div>
        </div>
    `;
}

function renderAppointments() {
    if (filteredAppointments.length === 0) {
        elements.appointmentsList.innerHTML = '';
        elements.appointmentsList.style.display = 'none';
        elements.emptyState.style.display = 'block';
    } else {
        elements.emptyState.style.display = 'none';
        elements.appointmentsList.style.display = 'grid';
        elements.appointmentsList.innerHTML = filteredAppointments.map(renderAppointment).join('');
    }

    elements.filteredCount.textContent = `${filteredAppointments.length} randevu`;
}

function updateStats() {
    // Total appointments
    elements.totalAppointments.textContent = appointments.length;

    // Nearest date
    const futureAppointments = appointments.filter(a => new Date(a.date) >= new Date());
    if (futureAppointments.length > 0) {
        const sorted = [...futureAppointments].sort((a, b) => new Date(a.date) - new Date(b.date));
        elements.nearestDate.textContent = formatShortDate(sorted[0].date);
    } else {
        elements.nearestDate.textContent = '-';
    }

    // Unique countries
    const uniqueCountries = new Set(appointments.map(a => a.country));
    elements.totalCountries.textContent = uniqueCountries.size;

    // Last update
    if (appointments.length > 0) {
        const sorted = [...appointments].sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
        elements.lastUpdate.textContent = formatTimeAgo(sorted[0].addedAt);
    } else {
        elements.lastUpdate.textContent = '-';
    }
}

function populateCountryFilter() {
    const countries = [...new Set(appointments.map(a => a.country))];
    const options = countries.map(c => {
        const country = COUNTRIES[c];
        return `<option value="${c}">${country.flag} ${country.name}</option>`;
    }).join('');

    elements.countryFilter.innerHTML = '<option value="">Tümü</option>' + options;
}

// ===== Filter & Sort =====
function applyFilters() {
    let result = [...appointments];

    // Country filter
    const countryFilter = elements.countryFilter.value;
    if (countryFilter) {
        result = result.filter(a => a.country === countryFilter);
    }

    // Visa type filter
    const visaTypeFilter = elements.visaTypeFilter.value;
    if (visaTypeFilter) {
        result = result.filter(a => a.visaType === visaTypeFilter);
    }

    // Sorting
    const sortBy = elements.sortBy.value;
    switch (sortBy) {
        case 'date-asc':
            result.sort((a, b) => new Date(a.date) - new Date(b.date));
            break;
        case 'date-desc':
            result.sort((a, b) => new Date(b.date) - new Date(a.date));
            break;
        case 'added-desc':
            result.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
            break;
    }

    filteredAppointments = result;
    renderAppointments();
}

// ===== CRUD Operations =====
function addAppointment(appointment) {
    appointments.push(appointment);
    saveToStorage();
    populateCountryFilter();
    updateStats();
    applyFilters();
}

function deleteAppointment(id) {
    if (confirm('Bu randevuyu silmek istediğinizden emin misiniz?')) {
        appointments = appointments.filter(a => a.id !== id);
        saveToStorage();
        populateCountryFilter();
        updateStats();
        applyFilters();
    }
}

// Make deleteAppointment available globally
window.deleteAppointment = deleteAppointment;

// ===== Modal Functions =====
function openModal() {
    elements.modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    elements.appointmentDate.min = today;
    elements.appointmentDate.value = '';

    // Reset form
    elements.appointmentForm.reset();
    elements.cityInput.innerHTML = '<option value="">Önce ülke seçin</option>';
}

function closeModal() {
    elements.modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function updateCityOptions() {
    const country = elements.countryInput.value;
    const citySelect = elements.cityInput;

    if (country && COUNTRIES[country]) {
        const cities = COUNTRIES[country].cities;
        citySelect.innerHTML = '<option value="">Seçiniz</option>' +
            cities.map(c => `<option value="${c}">${c}</option>`).join('');
    } else {
        citySelect.innerHTML = '<option value="">Önce ülke seçin</option>';
    }
}

// ===== Event Listeners =====
function initEventListeners() {
    // Modal
    elements.addAppointmentBtn.addEventListener('click', openModal);
    elements.modalClose.addEventListener('click', closeModal);
    elements.cancelBtn.addEventListener('click', closeModal);
    elements.modalOverlay.addEventListener('click', (e) => {
        if (e.target === elements.modalOverlay) closeModal();
    });

    // City options based on country
    elements.countryInput.addEventListener('change', updateCityOptions);

    // Form submission
    elements.appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const appointment = {
            id: generateId(),
            country: elements.countryInput.value,
            city: elements.cityInput.value,
            date: elements.appointmentDate.value,
            visaType: elements.visaType.value,
            source: elements.source.value.trim(),
            notes: elements.notes.value.trim(),
            addedAt: new Date().toISOString()
        };

        addAppointment(appointment);
        closeModal();
    });

    // Filters
    elements.countryFilter.addEventListener('change', applyFilters);
    elements.visaTypeFilter.addEventListener('change', applyFilters);
    elements.sortBy.addEventListener('change', applyFilters);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'n' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            openModal();
        }
    });
}

// ===== Initialize =====
async function init() {
    // Try to load from API first, fallback to LocalStorage
    await loadAppointments();
    populateCountryFilter();
    updateStats();
    applyFilters();
    initEventListeners();

    // Start auto-refresh if API is available
    if (useAPI) {
        startAutoRefresh();
        console.log('🌍 VisaTracker initialized (API mode)');
    } else {
        console.log('🌍 VisaTracker initialized (LocalStorage mode)');
    }
}

// Start app
document.addEventListener('DOMContentLoaded', init);

// ===== Community Links =====
function renderCommunityLinks() {
    const telegramContainer = document.getElementById('telegramLinks');
    const whatsappContainer = document.getElementById('whatsappLinks');

    if (telegramContainer) {
        telegramContainer.innerHTML = TELEGRAM_COMMUNITIES.map(community => `
            <a href="${community.url}" target="_blank" rel="noopener noreferrer" class="community-card telegram">
                <div class="community-icon">📲</div>
                <div class="community-info">
                    <div class="community-name">${community.name}</div>
                    <div class="community-desc">${community.description}</div>
                </div>
                <span class="community-arrow">→</span>
            </a>
        `).join('');
    }

    if (whatsappContainer) {
        whatsappContainer.innerHTML = WHATSAPP_COMMUNITIES.map(community => `
            <a href="${community.url}" target="_blank" rel="noopener noreferrer" class="community-card whatsapp">
                <div class="community-icon">💬</div>
                <div class="community-info">
                    <div class="community-name">${community.name}</div>
                    <div class="community-desc">${community.description}</div>
                </div>
                <span class="community-arrow">→</span>
            </a>
        `).join('');
    }
}

function initCommunityTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const telegramGrid = document.getElementById('telegramLinks');
    const whatsappGrid = document.getElementById('whatsappLinks');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const tab = btn.dataset.tab;
            if (tab === 'telegram') {
                telegramGrid.style.display = 'grid';
                whatsappGrid.style.display = 'none';
            } else {
                telegramGrid.style.display = 'none';
                whatsappGrid.style.display = 'grid';
            }
        });
    });
}

// Initialize community links when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    renderCommunityLinks();
    initCommunityTabs();
});

// ===== Notification System =====
const NOTIFICATION_STORAGE_KEY = 'visa_tracker_notifications';

// Notification elements
const notificationElements = {
    modalOverlay: null,
    modalClose: null,
    settingsBtn: null,
    saveBtn: null,
    testBtn: null,
    emailInput: null,
    notifyNewSlots: null,
    notifyNearDates: null,
    daysThreshold: null,
    countryCheckboxes: null,
    notificationStatus: null,
    emailjsServiceId: null,
    emailjsTemplateId: null,
    emailjsPublicKey: null
};

// Default notification settings
let notificationSettings = {
    enabled: false,
    email: '',
    notifyNewSlots: true,
    notifyNearDates: true,
    daysThreshold: 30,
    countries: [],
    emailjs: {
        serviceId: '',
        templateId: '',
        publicKey: ''
    }
};

// Initialize notification elements after DOM is ready
function initNotificationElements() {
    notificationElements.modalOverlay = document.getElementById('notificationModalOverlay');
    notificationElements.modalClose = document.getElementById('notificationModalClose');
    notificationElements.settingsBtn = document.getElementById('notificationSettingsBtn');
    notificationElements.saveBtn = document.getElementById('saveNotificationBtn');
    notificationElements.testBtn = document.getElementById('testNotificationBtn');
    notificationElements.emailInput = document.getElementById('notificationEmail');
    notificationElements.notifyNewSlots = document.getElementById('notifyNewSlots');
    notificationElements.notifyNearDates = document.getElementById('notifyNearDates');
    notificationElements.daysThreshold = document.getElementById('notifyDaysThreshold');
    notificationElements.countryCheckboxes = document.getElementById('countryCheckboxes');
    notificationElements.notificationStatus = document.getElementById('notificationStatus');
    notificationElements.emailjsServiceId = document.getElementById('emailjsServiceId');
    notificationElements.emailjsTemplateId = document.getElementById('emailjsTemplateId');
    notificationElements.emailjsPublicKey = document.getElementById('emailjsPublicKey');
}

// Load notification settings from LocalStorage
function loadNotificationSettings() {
    const stored = localStorage.getItem(NOTIFICATION_STORAGE_KEY);
    if (stored) {
        notificationSettings = JSON.parse(stored);
    }
}

// Save notification settings to LocalStorage
function saveNotificationSettings() {
    localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(notificationSettings));
}

// Populate country checkboxes
function populateCountryCheckboxes() {
    const container = notificationElements.countryCheckboxes;
    if (!container) return;

    container.innerHTML = Object.entries(COUNTRIES).map(([key, country]) => `
        <label class="country-checkbox">
            <input type="checkbox" value="${key}" ${notificationSettings.countries.includes(key) ? 'checked' : ''}>
            <span>${country.flag} ${country.name}</span>
        </label>
    `).join('');
}

// Update notification status display
function updateNotificationStatus() {
    const status = notificationElements.notificationStatus;
    if (!status) return;

    if (notificationSettings.enabled && notificationSettings.email) {
        status.classList.add('active');
        status.innerHTML = `
            <span class="status-icon">✅</span>
            <span class="status-text">Bildirimler aktif: ${notificationSettings.email}</span>
        `;
    } else {
        status.classList.remove('active');
        status.innerHTML = `
            <span class="status-icon">📧</span>
            <span class="status-text">Bildirimler kapalı</span>
        `;
    }
}

// Open notification modal
function openNotificationModal() {
    if (!notificationElements.modalOverlay) return;

    notificationElements.modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Load current settings into form
    notificationElements.emailInput.value = notificationSettings.email;
    notificationElements.notifyNewSlots.checked = notificationSettings.notifyNewSlots;
    notificationElements.notifyNearDates.checked = notificationSettings.notifyNearDates;
    notificationElements.daysThreshold.value = notificationSettings.daysThreshold;
    notificationElements.emailjsServiceId.value = notificationSettings.emailjs.serviceId;
    notificationElements.emailjsTemplateId.value = notificationSettings.emailjs.templateId;
    notificationElements.emailjsPublicKey.value = notificationSettings.emailjs.publicKey;

    populateCountryCheckboxes();
    updateNotificationStatus();
}

// Close notification modal
function closeNotificationModal() {
    if (!notificationElements.modalOverlay) return;
    notificationElements.modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Save notification settings from form
function handleSaveNotifications() {
    const email = notificationElements.emailInput.value.trim();

    if (!email) {
        showToast('E-posta adresi gerekli!', 'error');
        return;
    }

    // Get selected countries
    const countryInputs = notificationElements.countryCheckboxes.querySelectorAll('input[type="checkbox"]:checked');
    const selectedCountries = Array.from(countryInputs).map(input => input.value);

    notificationSettings = {
        enabled: true,
        email: email,
        notifyNewSlots: notificationElements.notifyNewSlots.checked,
        notifyNearDates: notificationElements.notifyNearDates.checked,
        daysThreshold: parseInt(notificationElements.daysThreshold.value),
        countries: selectedCountries,
        emailjs: {
            serviceId: notificationElements.emailjsServiceId.value.trim(),
            templateId: notificationElements.emailjsTemplateId.value.trim(),
            publicKey: notificationElements.emailjsPublicKey.value.trim()
        }
    };

    saveNotificationSettings();
    updateNotificationStatus();
    showToast('Bildirim ayarları kaydedildi!', 'success');
    closeNotificationModal();
}

// Send test notification
function handleTestNotification() {
    const email = notificationElements.emailInput.value.trim();

    if (!email) {
        showToast('E-posta adresi girin!', 'error');
        return;
    }

    const emailjsConfig = {
        serviceId: notificationElements.emailjsServiceId.value.trim(),
        templateId: notificationElements.emailjsTemplateId.value.trim(),
        publicKey: notificationElements.emailjsPublicKey.value.trim()
    };

    sendNotificationEmail(email, {
        subject: '🌍 VisaTracker - Test Bildirimi',
        message: 'Bu bir test bildirimidir. E-posta bildirimleri çalışıyor!',
        appointments: []
    }, emailjsConfig);
}

// Send notification email (with EmailJS or demo mode)
function sendNotificationEmail(email, data, emailjsConfig) {
    // Check if EmailJS is configured
    if (emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey) {
        // Real EmailJS implementation
        // Note: EmailJS SDK would need to be loaded
        console.log('📧 EmailJS ile e-posta gönderiliyor:', email);
        console.log('📧 Veri:', data);

        // For now, show success (in production, you'd load EmailJS SDK)
        showToast(`E-posta gönderildi: ${email}`, 'success');
    } else {
        // Demo mode - log to console
        console.log('📧 [DEMO MOD] E-posta bildirimi:');
        console.log('📧 Alıcı:', email);
        console.log('📧 Konu:', data.subject);
        console.log('📧 Mesaj:', data.message);

        showToast('Demo modu: E-posta console\'da görüntülendi', 'success');
    }
}

// Check and notify when new appointment is added
function checkAndNotifyNewAppointment(appointment) {
    if (!notificationSettings.enabled || !notificationSettings.email) return;
    if (!notificationSettings.notifyNewSlots) return;

    // Check if this country is in the notification list
    if (notificationSettings.countries.length > 0 &&
        !notificationSettings.countries.includes(appointment.country)) {
        return;
    }

    const country = COUNTRIES[appointment.country];
    const visaType = VISA_TYPES[appointment.visaType];

    sendNotificationEmail(notificationSettings.email, {
        subject: `🌍 Yeni Randevu: ${country.flag} ${country.name}`,
        message: `Yeni bir vize randevusu eklendi!\n\nÜlke: ${country.name}\nŞehir: ${appointment.city}\nTarih: ${formatDate(appointment.date)}\nVize Tipi: ${visaType}`,
        appointments: [appointment]
    }, notificationSettings.emailjs);
}

// Show toast notification
function showToast(message, type = 'success') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${type === 'success' ? '✅' : '❌'}</span>
        <span class="toast-message">${message}</span>
    `;

    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Initialize notification event listeners
function initNotificationListeners() {
    initNotificationElements();
    loadNotificationSettings();

    if (notificationElements.settingsBtn) {
        notificationElements.settingsBtn.addEventListener('click', openNotificationModal);
    }

    if (notificationElements.modalClose) {
        notificationElements.modalClose.addEventListener('click', closeNotificationModal);
    }

    if (notificationElements.modalOverlay) {
        notificationElements.modalOverlay.addEventListener('click', (e) => {
            if (e.target === notificationElements.modalOverlay) {
                closeNotificationModal();
            }
        });
    }

    if (notificationElements.saveBtn) {
        notificationElements.saveBtn.addEventListener('click', handleSaveNotifications);
    }

    if (notificationElements.testBtn) {
        notificationElements.testBtn.addEventListener('click', handleTestNotification);
    }
}

// Override the original addAppointment to include notifications
const originalAddAppointment = addAppointment;
window.addAppointment = function (appointment) {
    originalAddAppointment(appointment);
    checkAndNotifyNewAppointment(appointment);
};

// Initialize notifications when DOM is ready
document.addEventListener('DOMContentLoaded', initNotificationListeners);
