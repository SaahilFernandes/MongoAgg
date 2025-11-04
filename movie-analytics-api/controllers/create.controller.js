// controllers/create.controller.js
const Movie = require('../models/movie.model');
const User = require('../models/user.model');
const Booking = require('../models/booking.model');

exports.createMovie = async (req, res) => {
    try {
        const movie = await Movie.create(req.body);
        res.status(201).json({ message: 'Movie created successfully', movie });
    } catch (error) {
        res.status(400).json({ message: 'Error creating movie', error: error.message });
    }
};

exports.createUser = async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json({ message: 'User created successfully', user });
    } catch (error) {
        res.status(400).json({ message: 'Error creating user', error: error.message });
    }
};

exports.createBooking = async (req, res) => {
    try {
        const booking = await Booking.create(req.body);
        res.status(201).json({ message: 'Booking created successfully', booking });
    } catch (error) {
        res.status(400).json({ message: 'Error creating booking', error: error.message });
    }
};