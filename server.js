// Fichier : backend/server.js
// Point d'entrée principal du backend Express

require('dotenv').config(); // Charge les variables d'environnement
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const todoRoutes = require('./routes/todo');

const app = express();

// Middleware pour parser le JSON
app.use(express.json());
// Middleware CORS pour autoriser le frontend
app.use(cors());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

// Connexion à MongoDB et lancement du serveur
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(process.env.PORT || 5000, () => {
      console.log('Serveur backend démarré sur le port', process.env.PORT || 5000);
    });
  })
  .catch(err => {
    console.error('Erreur de connexion à MongoDB', err);
  });
