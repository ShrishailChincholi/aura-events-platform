# Pulse — Event Booking Platform

## 🌐 Live Demo
https://aura-events-platform.onrender.com

A responsive, single-page event discovery and ticket reservation experience.

## Run it

Install Node.js 18+ and run the following from the project directory:

```bash
npm install
npm start
```

Then visit `http://localhost:3000`. The website can also be opened directly, although live booking submissions require the server.

## Included features

- Modern homepage with a hero banner, featured event, category collection, CTA, navigation, and footer.
- Six event cards with date, time, venue, price, category, descriptions, and visual posters.
- Live keyword search plus category and date filters.
- Detail dialog with event schedule, organizer, venue, price, and direct booking action.
- Validated reservation form with name, email, phone, chosen event, ticket quantity, consent, and booking confirmation feedback.
- Responsive layouts for desktop, tablet, and phone screens.

## Project structure

- `index.html` — page structure and accessible controls.
- `styles.css` — responsive visual system and component styling.
- `script.js` — event data, filtering, detail dialog, smooth scrolling, and form interaction.
- `server.js` — Express application entry point and static-file serving.
- `src/controllers` — request handling for events and bookings.
- `src/models` — event lookup and in-memory booking storage.
- `src/routes` — API endpoints.

## API

- `GET /api/events` — list events. Supports `category`, `month`, and `query` filters.
- `GET /api/events/:id` — get one event.
- `POST /api/bookings` — create a reservation.
- `GET /api/bookings` — list in-memory reservations (development use).
