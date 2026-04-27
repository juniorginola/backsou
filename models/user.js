// Fichier : backend/models/user.js
// Modèle utilisateur pour MongoDB avec Mongoose

const mongoose = require('mongoose');

// Schéma utilisateur : email unique et mot de passe hashé
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('User', userSchema);