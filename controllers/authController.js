// Fichier : backend/controllers/authController.js
// Contrôleur pour l'authentification (inscription, connexion, logout)

const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Inscription d'un nouvel utilisateur
exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Validation simple
    if (!email || !password) return res.status(400).json({ message: 'Email et mot de passe requis' });
    // Vérifie si l'utilisateur existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(409).json({ message: 'Email déjà utilisé' });
    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashedPassword });
    await user.save();
    res.status(201).json({ message: 'Inscription réussie' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Connexion utilisateur
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email et mot de passe requis' });
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Identifiants invalides' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: 'Identifiants invalides' });
    // Génère le token JWT avec expiration 1h et temps d'action
    const now = Math.floor(Date.now() / 1000);
    const token = jwt.sign({ id: user._id, email: user.email, lastAction: now }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Déconnexion (côté client : suppression du token)
exports.logout = (req, res) => {
  // Ici, côté serveur, on ne gère rien car JWT est stateless
  res.json({ message: 'Déconnexion réussie' });
};
