const Book = require('../models/Book');

exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.render('index', { books });
  } catch (err) {
    res.status(500).send('Error loading books: ' + err.message);
  }
};

exports.showAddForm = (req, res) => {
  res.render('add');
};

exports.addBook = async (req, res) => {
  try {
    const { title, author, year, price } = req.body;
    await Book.create({ title, author, year, price });
    res.redirect('/');
  } catch (err) {
    res.status(400).send('Error adding book: ' + err.message);
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.redirect('/');
    res.render('edit', { book });
  } catch (err) {
    res.status(400).send('Error loading book: ' + err.message);
  }
};

exports.updateBook = async (req, res) => {
  try {
    const { title, author, year, price } = req.body;
    await Book.findByIdAndUpdate(req.params.id, { title, author, year, price }, { runValidators: true });
    res.redirect('/');
  } catch (err) {
    res.status(400).send('Error updating book: ' + err.message);
  }
};

exports.deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    res.status(400).send('Error deleting book: ' + err.message);
  }
};
