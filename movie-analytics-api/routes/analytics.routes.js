// routes/analytics.routes.js
const express = require('express');
const router = express.Router();
const { 
    getMovieBookings,
    getUserBookings,
    getTopUsers,
    getGenreWiseBookings,
    getActiveBookings
} = require('../controllers/analytics.controller');

router.get('/movie-bookings', getMovieBookings);
router.get('/user-bookings', getUserBookings);
router.get('/top-users', getTopUsers);
router.get('/genre-wise-bookings', getGenreWiseBookings);
router.get('/active-bookings', getActiveBookings);

module.exports = router;