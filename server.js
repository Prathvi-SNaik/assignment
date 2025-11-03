const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json()); // Middleware to parse JSON data


let events = [
  { id: 1, name: 'AI Workshop', date: '2025-11-15', location: 'Hall A' },
  { id: 2, name: 'Web Dev Bootcamp', date: '2025-11-16', location: 'Hall B' },
];

let bookings = [
  { id: 1, eventId: 1, participantName: 'John Doe', email: 'john@example.com' },
];



// 1. GET all events
app.get('/events', (req, res) => {
  res.json(events);
});

app.post('/events/add', (req, res) => {
  const newEvent = { id: events.length + 1, ...req.body };
  events.push(newEvent);
  res.status(201).json({ message: 'Event created', event: newEvent });
});


app.get('/event/:id', (req, res) => {
  const event = events.find(e => e.id == req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.json(event);
});

app.put('/event/:id', (req, res) => {
  const event = events.find(e => e.id == req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });

  Object.assign(event, req.body);
  res.json({ message: 'Event updated', event });
});


app.delete('/event/:id', (req, res) => {
  events = events.filter(e => e.id != req.params.id);
  res.json({ message: 'Event deleted' });
});


app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});


app.post('/api/bookings', (req, res) => {
  const newBooking = { id: bookings.length + 1, ...req.body };
  bookings.push(newBooking);
  res.status(201).json({ message: 'Booking created', booking: newBooking });
});


app.get('/api/bookings/:id', (req, res) => {
  const booking = bookings.find(b => b.id == req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  res.json(booking);
});


app.put('/api/bookings/:id', (req, res) => {
  const booking = bookings.find(b => b.id == req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });

  Object.assign(booking, req.body);
  res.json({ message: 'Booking updated', booking });
});


app.delete('/api/bookings/:id', (req, res) => {
  bookings = bookings.filter(b => b.id != req.params.id);
  res.json({ message: 'Booking cancelled' });
});


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
