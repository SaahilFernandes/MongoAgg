// models/booking.model.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const bookingSchema = new Schema({
    _id: String, // e.g., "B1"
    userId: String,
    movieId: String,
    bookingDate: Date,
    seats: Number,
    status: {
        type: String,
        enum: ['Booked', 'Cancelled'], // Status must be one of these values
    },
});

const Booking = mongoose.model('Booking', bookingSchema);
module.exports = Booking;