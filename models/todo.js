// Fichier : backend/models/todo.js
// Modèle Todo pour MongoDB avec Mongoose

const mongoose = require('mongoose');

// Schéma Todo : titre, état, et référence à l'utilisateur
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
});

module.exports = mongoose.model('Todo', todoSchema);