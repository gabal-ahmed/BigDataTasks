const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: { type: String, required: true },
  year: Number,
  rating: { type: Number, min: 0, max: 10 }
});

module.exports = mongoose.model('Movie', movieSchema);
