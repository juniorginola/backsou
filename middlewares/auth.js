// Fichier : backend/middlewares/auth.js
// Middleware pour vérifier le token JWT et gérer l'expiration

const jwt = require('jsonwebtoken');

// Durée maximale de session (1h) et inactivité (15min)
const MAX_SESSION_TIME = 60 * 60; // 1 heure en secondes
const MAX_IDLE_TIME = 15 * 60; // 15 minutes en secondes

module.exports = (req, res, next) => {
  // Récupère le token dans l'en-tête Authorization
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token manquant' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Token invalide ou expiré' });

    // Vérifie la durée de session
    const now = Math.floor(Date.now() / 1000);
    if (user.iat && user.exp && (user.exp - user.iat > MAX_SESSION_TIME)) {
      return res.status(403).json({ message: 'Session expirée (durée max)' });
    }
    // Vérifie l'inactivité
    if (user.lastAction && (now - user.lastAction > MAX_IDLE_TIME)) {
      return res.status(403).json({ message: 'Session expirée (inactivité)' });
    }
    // Met à jour le temps de la dernière action
    req.user = { ...user, lastAction: now };
    next();
  });
};
