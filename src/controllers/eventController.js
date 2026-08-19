const Event = require('../models/eventModel');
exports.listEvents = (req, res) => res.json({ data: Event.findAll(req.query), count: Event.findAll(req.query).length });
exports.getEvent = (req, res) => { const event = Event.findById(req.params.id); if (!event) return res.status(404).json({ message: 'Event not found.' }); res.json({ data: event }); };
