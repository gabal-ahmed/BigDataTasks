// Authentication: is there a user in the session?
exports.isLoggedIn = (req, res, next) => {
  if (!req.session.user) return res.redirect('/login');
  next();
};

// Authorization: runs after isLoggedIn. Only admins can continue.
exports.isAdmin = (req, res, next) => {
  if (req.session.user.role !== 'admin') {
    return res.status(403).render('error', {
      status: 403,
      message: 'Forbidden: only admins can access this page.'
    });
  }
  next();
};
