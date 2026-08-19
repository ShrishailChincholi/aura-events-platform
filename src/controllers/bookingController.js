const Event = require('../models/eventModel');
const Booking = require('../models/bookingModel');
exports.createBooking = (req, res) => { const { name, email, phone, event: eventId, tickets, terms } = req.body; if (!name || !email || !phone || !eventId || !tickets || !terms) return res.status(400).json({ message: 'Name, email, phone, event, ticket quantity, and consent are required.' }); const event = Event.findById(eventId); if (!event) return res.status(400).json({ message: 'The selected event is unavailable.' }); const booking = Booking.create({ name, email, phone, event: event.id, tickets: Number(tickets) }); res.status(201).json({ message: 'Booking created successfully.', data: booking }); };
exports.listBookings = (_req, res) => res.json({ data: Booking.findAll() });
