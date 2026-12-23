const Movie = require('../models/Movie');

exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ title: 1 });
    res.render('index', { movies });
  } catch (err) {
    res.status(500).render('error', { status: 500, message: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const stats = await Movie.aggregate([
      {
        $group: {
          _id: '$genre',
          count: { $sum: 1 },
          avgRating: { $avg: '$rating' }
        }
      },
      { $sort: { count: -1, _id: 1 } }
    ]);
    res.render('stats', { stats });
  } catch (err) {
    res.status(500).render('error', { status: 500, message: err.message });
  }
};

exports.showAddForm = (req, res) => {
  res.render('add', { error: null });
};

exports.addMovie = async (req, res) => {
  try {
    const { title, genre, year, rating } = req.body;
    await Movie.create({ title, genre, year, rating });
    res.redirect('/');
  } catch (err) {
    res.status(400).render('add', { error: err.message });
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).render('error', { status: 404, message: 'Movie not found.' });
    res.render('edit', { movie, error: null });
  } catch (err) {
    res.status(400).render('error', { status: 400, message: err.message });
  }
};

exports.updateMovie = async (req, res) => {
  try {
    const { title, genre, year, rating } = req.body;
    await Movie.findByIdAndUpdate(req.params.id, { title, genre, year, rating }, { runValidators: true });
    res.redirect('/');
  } catch (err) {
    res.status(400).render('error', { status: 400, message: err.message });
  }
};

exports.deleteMovie = async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    res.status(400).render('error', { status: 400, message: err.message });
  }
};
