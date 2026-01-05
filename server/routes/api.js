const express = require('express');
const router = express.Router();
const { appointmentQueries, sourceQueries } = require('../database');

// Country mapping for parsing
const COUNTRY_MAP = {
    'usa': { name: 'ABD', flag: '🇺🇸' },
    'uk': { name: 'İngiltere', flag: '🇬🇧' },
    'germany': { name: 'Almanya', flag: '🇩🇪' },
    'france': { name: 'Fransa', flag: '🇫🇷' },
    'spain': { name: 'İspanya', flag: '🇪🇸' },
    'italy': { name: 'İtalya', flag: '🇮🇹' },
    'greece': { name: 'Yunanistan', flag: '🇬🇷' },
    'canada': { name: 'Kanada', flag: '🇨🇦' },
    'australia': { name: 'Avustralya', flag: '🇦🇺' },
    'schengen': { name: 'Schengen', flag: '🇪🇺' }
};

// GET /api/appointments - Get all appointments
router.get('/appointments', (req, res) => {
    try {
        const { country, limit } = req.query;
        let appointments;

        if (country) {
            appointments = appointmentQueries.getByCountry(country);
        } else {
            appointments = appointmentQueries.getAll();
        }

        // Apply limit if specified
        if (limit) {
            appointments = appointments.slice(0, parseInt(limit));
        }

        // Transform to frontend format
        const transformed = appointments.map(apt => ({
            id: apt.id.toString(),
            country: apt.country,
            city: apt.city,
            date: apt.date,
            visaType: apt.visa_type,
            source: apt.source,
            notes: apt.notes,
            addedAt: apt.created_at
        }));

        res.json({
            success: true,
            data: transformed,
            count: transformed.length
        });
    } catch (error) {
        console.error('Error fetching appointments:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET /api/appointments/upcoming - Get upcoming appointments
router.get('/appointments/upcoming', (req, res) => {
    try {
        const days = parseInt(req.query.days) || 90;
        const appointments = appointmentQueries.getUpcoming(days);

        const transformed = appointments.map(apt => ({
            id: apt.id.toString(),
            country: apt.country,
            city: apt.city,
            date: apt.date,
            visaType: apt.visa_type,
            source: apt.source,
            notes: apt.notes,
            addedAt: apt.created_at
        }));

        res.json({
            success: true,
            data: transformed,
            count: transformed.length
        });
    } catch (error) {
        console.error('Error fetching upcoming appointments:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET /api/appointments/:id - Get single appointment
router.get('/appointments/:id', (req, res) => {
    try {
        const appointment = appointmentQueries.getById(parseInt(req.params.id));

        if (!appointment) {
            return res.status(404).json({ success: false, error: 'Appointment not found' });
        }

        res.json({
            success: true,
            data: {
                id: appointment.id.toString(),
                country: appointment.country,
                city: appointment.city,
                date: appointment.date,
                visaType: appointment.visa_type,
                source: appointment.source,
                notes: appointment.notes,
                addedAt: appointment.created_at
            }
        });
    } catch (error) {
        console.error('Error fetching appointment:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// POST /api/appointments - Create new appointment
router.post('/appointments', (req, res) => {
    try {
        const { country, city, date, visaType, source, notes } = req.body;

        // Validation
        if (!country || !city || !date || !visaType) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields: country, city, date, visaType'
            });
        }

        // Check if already exists
        const existing = appointmentQueries.exists(country, city, date, visaType);
        if (existing) {
            return res.status(409).json({
                success: false,
                error: 'Appointment already exists',
                existingId: existing.id
            });
        }

        const appointment = appointmentQueries.create({
            country,
            city,
            date,
            visa_type: visaType,
            source: source || 'Manuel Giriş',
            notes
        });

        res.status(201).json({
            success: true,
            data: {
                id: appointment.id.toString(),
                country: appointment.country,
                city: appointment.city,
                date: appointment.date,
                visaType: appointment.visa_type,
                source: appointment.source,
                notes: appointment.notes
            }
        });
    } catch (error) {
        console.error('Error creating appointment:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// DELETE /api/appointments/:id - Delete appointment
router.delete('/appointments/:id', (req, res) => {
    try {
        const result = appointmentQueries.delete(parseInt(req.params.id));

        if (result.changes === 0) {
            return res.status(404).json({ success: false, error: 'Appointment not found' });
        }

        res.json({ success: true, message: 'Appointment deleted' });
    } catch (error) {
        console.error('Error deleting appointment:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET /api/stats - Get statistics
router.get('/stats', (req, res) => {
    try {
        const stats = appointmentQueries.getStats();

        res.json({
            success: true,
            data: {
                totalAppointments: stats.total,
                countriesCount: stats.byCountry.length,
                byCountry: stats.byCountry.map(c => ({
                    country: c.country,
                    name: COUNTRY_MAP[c.country]?.name || c.country,
                    flag: COUNTRY_MAP[c.country]?.flag || '🌍',
                    count: c.count
                })),
                nearestAppointment: stats.nearest ? {
                    date: stats.nearest.date,
                    country: stats.nearest.country,
                    city: stats.nearest.city
                } : null,
                lastUpdated: stats.lastUpdated
            }
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET /api/sources - Get active sources
router.get('/sources', (req, res) => {
    try {
        const sources = sourceQueries.getAll();

        res.json({
            success: true,
            data: sources.map(s => ({
                id: s.id,
                name: s.name,
                type: s.type,
                channelId: s.channel_id,
                url: s.url,
                lastChecked: s.last_checked
            }))
        });
    } catch (error) {
        console.error('Error fetching sources:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET /api/health - Health check
router.get('/health', (req, res) => {
    res.json({
        success: true,
        status: 'healthy',
        timestamp: new Date().toISOString()
    });
});

module.exports = router;
