const path = require('path');
const express = require('express');
const eventRoutes = require('./src/routes/eventRoutes');
const bookingRoutes = require('./src/routes/bookingRoutes');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);
app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'index.html')));

app.get('/hey', (req, res) => {
    res.send('Hey there!');
})

app.listen(port, () => console.log(`Pulse is running at http://localhost:${port}`));