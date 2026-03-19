# Exercice REST API avec Mongoose

Instructions pour lancer et tester l'API locale.

Prérequis

- Node.js installé
- MongoDB local en marche OU une URI Mongo Atlas

Installation

1. Installer les dépendances:

```bash
npm install
```

2. Créer un fichier `.env` (ex: copier le fichier `.env` fourni) et définir:

```
MONGO_URI=mongodb://localhost:27017/restapi
PORT=3000
```

Lancer le serveur

```bash
npm start
```

API Endpoints (Postman):

- GET /users -> Récupère tous les utilisateurs
- POST /users -> Crée un nouvel utilisateur (body JSON: `{ "name":"...", "email":"...", "age": 30 }`)
- PUT /users/:id -> Modifie un utilisateur par ID (body JSON avec champs à mettre à jour)
- DELETE /users/:id -> Supprime un utilisateur par ID

Notes

- Le code contient des commentaires en français expliquant chaque partie.
- Tester les routes via Postman en utilisant `http://localhost:3000`.
