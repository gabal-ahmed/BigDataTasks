const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');
const { isLoggedIn, isAdmin } = require('../middleware/auth');

router.get('/', isLoggedIn, movieController.getAllMovies);
router.get('/stats', isLoggedIn, movieController.getStats);
router.get('/add', isLoggedIn, isAdmin, movieController.showAddForm);
router.post('/add', isLoggedIn, isAdmin, movieController.addMovie);
router.get('/edit/:id', isLoggedIn, isAdmin, movieController.showEditForm);
router.put('/edit/:id', isLoggedIn, isAdmin, movieController.updateMovie);
router.delete('/delete/:id', isLoggedIn, isAdmin, movieController.deleteMovie);

module.exports = router;
