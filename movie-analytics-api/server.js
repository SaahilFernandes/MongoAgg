// server.js
const express = require('express');
const connectDB = require('./config/db');
const createRoutes = require('./routes/create.routes');
const analyticsRoutes = require('./routes/analytics.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to Database
connectDB();

// Middlewares
app.use(express.json()); // To parse JSON bodies

// --- Routes ---
app.get('/', (req, res) => {
    res.send('<h1>Movie Analytics API is running!</h1>');
});

// Mount the routes
app.use('/api', createRoutes); // For POST /api/movies, /api/users, etc.
app.use('/api/analytics', analyticsRoutes); // For GET /api/analytics/movie-bookings, etc.


// --- Start Server ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});