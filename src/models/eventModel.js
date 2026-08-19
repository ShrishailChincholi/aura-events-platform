const events = require('../data/events');
exports.findAll = ({ category, month, query } = {}) => events.filter(event =>
  (!category || category === 'all' || event.category === category) &&
  (!month || month === 'all' || event.month === month) &&
  (!query || `${event.name} ${event.venue} ${event.category}`.toLowerCase().includes(query.toLowerCase()))
);
exports.findById = id => events.find(event => event.id === id);
