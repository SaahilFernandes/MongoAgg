// models/movie.model.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const movieSchema = new Schema({
    _id: String, // e.g., "M01"
    title: String,
    genre: String,
    releaseYear: Number,
    durationMins: Number,
});

const Movie = mongoose.model('Movie', movieSchema);
module.exports = Movie;