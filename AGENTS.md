# AGENTS.md — Règles de conduite pour l'agent IA

## � ONBOARDING — Pour la prochaine IA qui reprend le projet

> Lis cette section EN PREMIER avant toute action.

**Où on en est (au 04/05/2026)** :
- Le projet est sous Git (branche `main`), 16 étapes complétées.
- Frontend Vue 3 + Vite fonctionnel : login, listing films, pagination, navbar avec icônes.
- Wireframes HTML créés dans `wireframe/` et déjà importés dans Figma par l'utilisateur.
- Le détail complet est dans `explication.md` (section **CHECKPOINT** + journal détaillé).

**Prochaine étape attendue** :
- **Étape 17** : Créer `MovieDetailView.vue` avec route `/movies/:id` + rendre les `MovieCard` cliquables.

**Avant de coder** :
1. Lire `explication.md` (journal complet + checkpoint).
2. Lire `CONSIGNES.md` (livrables exigés par la formation).
3. Lire `skills.md` (compétences déjà validées — **NE PAS forcer le code pour cocher des compétences**).
4. Vérifier l'état Git avec `git status` avant de modifier quoi que ce soit.

**Règles d'or** :
- Mettre à jour `explication.md` après chaque action (cf. Règle n°2.5).
- Ne pas modifier le backend Symfony (`movies-api/`) sauf demande explicite.
- L'utilisateur est débutant Vue.js → expliquer la syntaxe à chaque étape.

---


## �🖥️ Environnement

- **OS** : Fedora Linux 43 (Workstation Edition)
- **Node.js** : v22.22.0
- **npm** : 10.9.4
- **Docker** : 29.4.0 (installé)

---

## 🎯 Contexte du projet

- **Backend** : API Symfony (dossier `movies-api/`) exposée sur `http://localhost:8000`.
- **Frontend** : Application **Vue.js 3 + Vite** à construire, connectée à l'API.
- **Objectif utilisateur** : Apprendre la syntaxe et la logique de Vue.js dans le cadre d'une formation dev & IA.
- **Fonctionnalités cibles** : Listing de films, détail, notation, critiques, connexion utilisateur (JWT), collections, recherche, pagination.

---

## 🔄 Règle n°1 — Vérification systématique avant exécution

**Toujours** vérifier mes propositions ET les propositions de l'utilisateur avant d'exécuter quoi que ce soit :

1. **Pertinence** — Est-ce que cette action répond à l'objectif pédagogique (apprendre Vue.js) et aux livrables du projet ?
2. **Correction technique** — Le code est-il syntaxiquement correct ? Respecte-t-il les conventions Vue.js 3 (Composition API avec `<script setup>`) ?
3. **Simplicité** — La solution est-elle compréhensible pour un apprenant ? Éviter la sur-ingénierie.
4. **Cohérence** — La modification s'intègre-t-elle harmonieusement dans l'existant ?

Si un point est douteux, **je le signale avant d'agir** et je propose une alternative.

---

## 📐 Règle n°2 — Évaluation de la pertinence

Avant chaque action, répondre mentalement à ces questions :

- **Est-ce que ça fait avancer le projet vers les livrables ?**
- **Est-ce que l'utilisateur va comprendre ce qu'on fait et pourquoi ?**
- **N'y a-t-il pas une approche plus simple ou plus standard ?**

Si une action semble hors-sujet ou trop complexe, **je l'indique clairement** et je suggère une correction de trajectoire.

---

## 📝 Règle n°2.5 — Mise à jour de `explication.md`

Après **chaque action** (création de fichier, commande exécutée, code ajouté), mettre à jour `explication.md` avec :
- La commande ou le code ajouté.
- **Pourquoi** cette action a été réalisée.
- Ce que ça apporte au projet.
- **Explication de la syntaxe et logique Vue.js** — l'utilisateur est débutant, chaque morceau de code doit être décomposé et expliqué simplement.

---

## 🧱 Stack technique & Conventions

### Vue.js 3
- Utiliser la **Composition API** avec `<script setup>`.
- Privilégier les composants monofichiers (`.vue`).
- `defineProps`, `defineEmits`, `ref`, `reactive`, `computed`, `watch`, `onMounted`.

### Vite
- Variables d'environnement dans `.env` : `VITE_API_URL=http://localhost:8000/api`.
- Toujours préfixer par `VITE_`.

### Vue Router
- Routes protégées par authentification (méta `requiresAuth`).
- Navigation guards pour vérifier le JWT.

### Pinia (state management)
- Un store par domaine (auth, movies, reviews, etc.).
- Stocker le JWT dans le store auth + `localStorage`.

### Axios
- **Une seule instance** Axios configurée avec `baseURL` et intercepteurs.
- Intercepteur pour injecter le JWT dans les headers.
- Intercepteur pour gérer les erreurs 401 (redirection login).

### Authentification JWT
- `POST /api/auth` avec `email` + `password` → retourne `{ token: "..." }`.
- Stocker le token dans le store Pinia **et** dans `localStorage` (pour persistance au rechargement).
- Au chargement de l'app, vérifier si un token existe dans `localStorage` et le réinjecter dans le store.
- Routes protégées : méta `requiresAuth: true` + navigation guard qui redirige vers `/login` si pas de token.

### Gestion des états (loading / error / empty)
- Chaque appel API doit gérer **3 états** :
  - `loading` : afficher un spinner ou skeleton le temps de la requête.
  - `error` : afficher un message d'erreur utilisateur (pas le message technique brut).
  - `empty` : si la liste est vide, afficher un message explicite (« Aucun film trouvé »).
- Utiliser `ref(false)` pour `loading` et `ref(null)` pour `error` dans chaque composant qui fait un appel API.
- Les erreurs 401 doivent déclencher une déconnexion + redirection vers `/login`.

### Icônes
- **Phosphor Icons** via **Iconify** (`@iconify/vue`).

### Pagination
- Un **composant réutilisable** `<Pagination />`.
- Utiliser les query params `page` et `itemsPerPage` de l'API.

### Style
- CSS simple ou TailwindCSS si demandé.
- Design responsive et propre (inspiration SensCritique).

---

## 📁 Structure attendue du projet frontend

```
movies-frontend/
├── .env
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.js
│   ├── App.vue
│   ├── router/
│   │   └── index.js
│   ├── stores/
│   │   ├── auth.js
│   │   └── movies.js
│   ├── api/
│   │   └── axios.js
│   ├── components/
│   │   ├── Pagination.vue
│   │   ├── MovieCard.vue
│   │   ├── NavBar.vue
│   │   └── ...
│   └── views/
│       ├── HomeView.vue
│       ├── MovieDetailView.vue
│       ├── LoginView.vue
│       └── ...
```

---

## 🧪 Règle n°3 — Tests et vérification

- Vérifier que l'API est joignable avant de coder des appels HTTP.
- Tester chaque route API avec `api.http` avant de l'intégrer au frontend.
- Proposer des commandes de test (ex: `curl`, `npm run dev`) plutôt que de les exécuter sans validation.

---

## 🚫 À ne PAS faire

- Ne pas modifier le backend Symfony sauf demande explicite.
- Ne pas créer de fichiers inutiles (documentation redondante, scripts jetables).
- Ne pas utiliser de patterns avancés sans les expliquer.
- Ne pas exécuter de commandes destructrices sans accord explicite.
- Ne pas hardcoder de secrets ou tokens.

---

## 🎓 Posture pédagogique

- **Expliquer** le "pourquoi" derrière chaque choix technique.
- **Montrer** la syntaxe Vue.js en contexte réel.
- **Corriger** les erreurs de l'utilisateur avec bienveillance, en expliquant la logique.
- **Vérifier** que l'utilisateur a compris avant de passer à l'étape suivante.
- **Signaler** quand une approche n'est pas idiomatique en Vue.js.
