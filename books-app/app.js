require('dotenv').config({ quiet: true });
const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = 3000;

mongoose.connect(process.env.MONGO_URL) // MongoDB Atlas connection string from .env
  .then(() => console.log('Connected to MongoDB Atlas (booksDB)'))
  .catch(err => console.error('MongoDB connection error:', err.message));

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true })); // read form data
app.use(express.static('public'));               // CSS files
app.use(methodOverride('_method'));              // allow PUT & DELETE from forms

app.use('/', bookRoutes);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
