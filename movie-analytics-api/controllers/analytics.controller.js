// controllers/analytics.controller.js
const Booking = require('../models/booking.model');

// Route 1: /analytics/movie-bookings
exports.getMovieBookings = async (req, res) => {
    try {
        const result = await Booking.aggregate([
            {
                $group: {
                    _id: '$movieId',
                    totalBookings: { $sum: 1 },
                    totalSeats: { $sum: '$seats' }
                }
            },
            {
                $lookup: {
                    from: 'movies',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'movieDetails'
                }
            },
            { $unwind: '$movieDetails' },
            {
                $project: {
                    _id: 0,
                    movieTitle: '$movieDetails.title',
                    totalBookings: 1,
                    totalSeats: 1
                }
            }
        ]);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching movie bookings analytics', error: error.message });
    }
};

// Route 2: /analytics/user-bookings
exports.getUserBookings = async (req, res) => {
    try {
        const result = await Booking.aggregate([
            {
                $lookup: { from: 'movies', localField: 'movieId', foreignField: '_id', as: 'movie' }
            },
            { $unwind: '$movie' },
            {
                $group: {
                    _id: '$userId',
                    bookings: {
                        $push: {
                            movieTitle: '$movie.title',
                            seats: '$seats',
                            status: '$status',
                            bookingDate: '$bookingDate'
                        }
                    }
                }
            },
            {
                $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' }
            },
            { $unwind: '$user' },
            {
                $project: {
                    _id: 0,
                    userName: '$user.name',
                    bookings: 1
                }
            }
        ]);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user bookings analytics', error: error.message });
    }
};

// Route 3: /analytics/top-users
exports.getTopUsers = async (req, res) => {
    try {
        const result = await Booking.aggregate([
            {
                $group: {
                    _id: '$userId',
                    bookingCount: { $sum: 1 }
                }
            },
            {
                $match: { bookingCount: { $gt: 2 } }
            },
            {
                $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' }
            },
            { $unwind: '$user' },
            {
                $project: {
                    _id: 0,
                    userName: '$user.name',
                    bookingCount: 1
                }
            }
        ]);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching top users analytics', error: error.message });
    }
};

// Route 4: /analytics/genre-wise-bookings
exports.getGenreWiseBookings = async (req, res) => {
    try {
        const result = await Booking.aggregate([
            {
                $lookup: { from: 'movies', localField: 'movieId', foreignField: '_id', as: 'movie' }
            },
            { $unwind: '$movie' },
            {
                $group: {
                    _id: '$movie.genre',
                    totalSeatsBooked: { $sum: '$seats' }
                }
            },
            {
                $project: {
                    _id: 0,
                    genre: '$_id',
                    totalSeatsBooked: 1
                }
            }
        ]);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching genre-wise analytics', error: error.message });
    }
};

// Route 5: /analytics/active-bookings
exports.getActiveBookings = async (req, res) => {
    try {
        const result = await Booking.aggregate([
            {
                $match: { status: 'Booked' }
            },
            {
                $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' }
            },
            { $unwind: '$user' },
            {
                $lookup: { from: 'movies', localField: 'movieId', foreignField: '_id', as: 'movie' }
            },
            { $unwind: '$movie' },
            {
                $project: {
                    _id: 0,
                    bookingId: '$_id',
                    userName: '$user.name',
                    movieTitle: '$movie.title',
                    seats: 1,
                    bookingDate: 1
                }
            }
        ]);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching active bookings analytics', error: error.message });
    }
};

