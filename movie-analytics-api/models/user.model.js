// models/user.model.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
    _id: String, // e.g., "U1"
    name: String,
    email: String,
    joinedAt: Date,
});

const User = mongoose.model('User', userSchema);
module.exports = User;