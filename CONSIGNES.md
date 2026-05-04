# Sujet du Projet : API Films — Lancement et exploration

## 🎯 Objectif
Réaliser le front-end d'une API de films similaire à SensCritique : listing, détail, notation, critiques, connexion utilisateur.

## Mise en contexte
Le code de l'API backend est disponible dans le Moodle du module (fichier ZIP). Elle expose notamment :
- Des routes de lecture (GET films, détail d'un film, recherche)
- Des routes authentifiées (POST notation, écriture de critique) nécessitant un JWT
- Un fichier `api.http` pour tester toutes les routes

👉 Récupérer le projet, le lancer en local (via Docker ou directement) et tester le bon fonctionnement des routes.

### 📦 Livrables
- L'API est lancée sur http://localhost:8000
- Les requêtes GET renvoient un résultat en JSON

### Ressources
- API backend : fichier ZIP disponible dans le Drive du module
- Documentation Docker : docs.docker.com/get-started

### 📚 Notions acquises
- API REST (routes, verbes HTTP, JWT)
- Lancement d'un backend local

### 🎯 Compétences
- Intégrer un appel HTTP vers une API
- Comprendre et tester une API REST

---

## 2.3 — Wireframes et développement du front-end
**Durée** : 3 jours | **Format** : Individuel en autonomie

### 🎯 Objectif
Concevoir les wireframes puis développer une application Vue.js complète connectée à l'API Films.

### Déroulement

**Étape 1 — Wireframes**
Analyser les fonctionnalités de l'API (README + fichier `api.http`). Dessiner les wireframes des pages principales (listing, détail, connexion…) avec Whimsical ou équivalent. Des maquettes basse fidélité suffisent.

**Étape 2 — Développement**
Initialiser un projet Vue.js avec Vite. Configurer une instance Axios unique (variable d'environnement `VITE_API_URL` dans `.env`). Créer un composant de pagination réutilisable. Utiliser Phosphor Icons via Iconify. Gérer l'authentification (stockage du JWT, routes protégées).

### 📦 Livrables finaux
- Wireframes : schéma de chaque page principale du site
- Application Vue.js : au moins 3 fonctionnalités opérationnelles (ex. listing, détail, notation)
- Connexion utilisateur fonctionnelle

### Ressources
- Vue Router : router.vuejs.org/guide
- Pinia : pinia.vuejs.org/introduction.html
- Axios : axios-http.com/fr/docs/intro
- Variables d'environnement Vite : vite.dev/guide/env-and-mode
- Iconify + Phosphor Icons : phosphoricons.com
- Whimsical (wireframes) : whimsical.com/wireframes
- SensCritique (inspiration) : senscritique.com

### 📚 Notions acquises
- Wireframing
- Architecture composants Vue.js
- Pinia (state management)
- Authentification JWT

### 🎯 Compétences
- Modéliser une application web avec des composants réutilisables
- Mettre en place le routeur Vue.js
- Intégrer une API distante
- Gérer l'état applicatif avec Pinia
