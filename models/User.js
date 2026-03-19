const mongoose = require("mongoose");

// Schéma Mongoose pour l'utilisateur
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, default: null },
  createdAt: { type: Date, default: Date.now },
});

// Exporter le modèle User
module.exports = mongoose.model("User", userSchema);
