// Fichier : backend/routes/auth.js
// Routes pour l'authentification

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Route inscription
router.post('/register', authController.register);
// Route connexion
router.post('/login', authController.login);
// Route déconnexion
router.post('/logout', authController.logout);

module.exports = router;