// Fichier : backend/controllers/todoController.js
// Contrôleur pour la gestion des tâches (CRUD)

const Todo = require('../models/todo');

// Lister les tâches de l'utilisateur connecté
exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.user.id });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Ajouter une tâche
exports.addTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ message: 'Titre requis' });
    const todo = new Todo({ title, description, userId: req.user.id });
    await todo.save();
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Modifier une tâche
exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;
    const todo = await Todo.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { title, description, completed },
      { new: true }
    );
    if (!todo) return res.status(404).json({ message: 'Tâche non trouvée' });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Supprimer une tâche
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!todo) return res.status(404).json({ message: 'Tâche non trouvée' });
    res.json({ message: 'Tâche supprimée' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
