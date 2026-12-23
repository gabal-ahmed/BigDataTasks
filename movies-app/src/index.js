require('dotenv').config({ quiet: true });
const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const session = require('express-session');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const movieRoutes = require('./routes/movieRoutes');

const app = express();
const PORT = 3000;

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('Connected to MongoDB, database: ' + mongoose.connection.name))
  .catch(err => console.error('MongoDB connection error:', err.message));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));          // views folder is inside src
app.use(express.urlencoded({ extended: true }));           // read form data
app.use(express.static(path.join(__dirname, 'public')));   // CSS files
app.use(methodOverride('_method'));                        // allow PUT & DELETE from forms

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 }
}));

// make the logged-in user available in every view
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

app.use('/', authRoutes);
app.use('/', movieRoutes);

app.use((req, res) => {
  res.status(404).render('error', { status: 404, message: 'Page not found.' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
