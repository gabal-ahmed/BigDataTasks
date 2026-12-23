const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.showRegister = (req, res) => {
  if (req.session.user) return res.redirect('/');
  res.render('register', { error: null, form: {} });
};

exports.register = async (req, res) => {
  const { name, email, password } = req.body; // role is NOT read from the form
  try {
    if (!name || !email || !password) {
      return res.status(400).render('register', { error: 'All fields are required.', form: { name, email } });
    }
    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) {
      return res.status(400).render('register', { error: 'This email is already registered.', form: { name, email } });
    }
    const hash = await bcrypt.hash(password, 10);
    await User.create({ name, email: email.toLowerCase().trim(), password: hash });
    res.redirect('/login');
  } catch (err) {
    res.status(500).render('register', { error: 'Error: ' + err.message, form: { name, email } });
  }
};

exports.showLogin = (req, res) => {
  if (req.session.user) return res.redirect('/');
  res.render('login', { error: null, email: '' });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: (email || '').toLowerCase().trim() });
    const ok = user && await bcrypt.compare(password || '', user.password);
    if (!ok) {
      return res.status(401).render('login', { error: 'Wrong email or password.', email });
    }
    req.session.user = { id: user._id, name: user.name, email: user.email, role: user.role };
    res.redirect('/');
  } catch (err) {
    res.status(500).render('login', { error: 'Error: ' + err.message, email });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
};
