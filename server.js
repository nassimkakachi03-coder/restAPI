// server.js - point d'entrée de l'API REST
// - configure Express
// - connecte la base de données via Mongoose
// - implémente les routes CRUD pour les utilisateurs

require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour parser le corps des requêtes en JSON
app.use(express.json());

// Connexion à la BDD
connectDB();

// ROUTES

// GET /users - Retourne tous les utilisateurs
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

// POST /users - Crée un nouvel utilisateur
app.post("/users", async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const user = new User({ name, email, age });
    await user.save();
    return res.status(201).json(user);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// PUT /users/:id - Met à jour un utilisateur par ID
app.put("/users/:id", async (req, res) => {
  try {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!user) return res.status(404).json({ error: "Utilisateur non trouvé" });
    return res.json(user);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// DELETE /users/:id - Supprime un utilisateur par ID
app.delete("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ error: "Utilisateur non trouvé" });
    return res.json({ message: "Utilisateur supprimé" });
  } catch (err) {
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

// Démarrer le serveur
app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));
