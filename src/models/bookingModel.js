const bookings = [];
exports.create = booking => { const record = { id: `PULSE-${Date.now().toString(36).toUpperCase()}`, createdAt: new Date().toISOString(), ...booking }; bookings.push(record); return record; };
exports.findAll = () => bookings;
