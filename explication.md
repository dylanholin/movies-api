# explication.md — Journal de bord du projet

> Ce fichier retrace **chaque action** réalisée sur le projet (commandes, code ajouté/modifié) avec **l'explication du pourquoi**.

---

## 📋 Résumé des étapes

| Étape | Date | Description |
|-------|------|-------------|
| 1 | 04/05/2026 | Création du fichier `AGENTS.md` |
| 2 | 04/05/2026 | Création du fichier `explication.md` |
| 3 | 04/05/2026 | Amélioration de `AGENTS.md` (3 ajouts) |
| 4 | 04/05/2026 | Installation Docker + lancement API |
| 5 | 04/05/2026 | Initialisation projet Vue.js + dépendances |
| 6 | 04/05/2026 | Création `.env` + instance Axios |
| 7 | 04/05/2026 | Création du store Pinia pour l'authentification (`auth.js`) |
| 8 | 04/05/2026 | Sauvegarde des consignes du projet (`CONSIGNES.md`) |
| 9 | 04/05/2026 | Configuration de Vue Router et initialisation de l'application |
| 10 | 04/05/2026 | Création du fichier `skills.md` pour le suivi des compétences |
| 11 | 04/05/2026 | Implémentation de `LoginView.vue` + vérification build |
| 12 | 04/05/2026 | Listing films (`movies` store + `MovieCard` + `HomeView`) |
| 13 | 04/05/2026 | Correction globale 401 + composant `Pagination.vue` + build |
| 14 | 04/05/2026 | Création d'une `NavBar` avec intégration de Phosphor Icons |
| 15 | 04/05/2026 | Création des wireframes HTML (Home, Detail, Login) pour Figma |
| 16 | 04/05/2026 | Initialisation Git (`.gitignore`, premier commit, push remote) |

---

## 🚦 CHECKPOINT — État du projet au 04/05/2026

### ✅ Terminé
- API Symfony lancée via Docker (`localhost:8000`)
- Projet Vue 3 + Vite initialisé
- Instance Axios unique avec intercepteurs (JWT + 401)
- Store Pinia `auth` (login, logout, token localStorage)
- Store Pinia `movies` (fetchMovies avec pagination)
- Vue Router configuré (routes `/` et `/login`, navigation guard)
- `LoginView.vue` fonctionnelle (formulaire, loading, error, redirection)
- `HomeView.vue` avec listing films (loading, error, empty, v-for)
- `MovieCard.vue` (composant réutilisable avec props)
- `Pagination.vue` (composant réutilisable avec emits)
- `NavBar.vue` avec Phosphor Icons (Iconify)
- Wireframes HTML créés dans `wireframe/` (prêts pour import Figma)
- Wireframes importés dans Figma par l'utilisateur ✅
- Dépôt Git initialisé + premier commit + push remote ✅

### ⏳ À faire (prochaines étapes)
- Créer `MovieDetailView.vue` (route `/movies/:id`)
- Rendre les `MovieCard` cliquables (lien vers le détail)
- Ajouter une action authentifiée (notation ou critique)
- Déploiement éventuel (`npm run build` → `dist/`)

---

## 🔧 Détail des actions

### Étape 1 — Création de `AGENTS.md`

**Fichier créé** : `/AGENTS.md`

**Pourquoi ?**
- Définir les règles de conduite que l'agent IA doit suivre en permanence.
- Garantir que chaque action est vérifiée avant exécution (pertinence, correction, simplicité, cohérence).
- Fixer la stack technique (Vue.js 3, Vite, Pinia, Axios, Vue Router, Phosphor Icons).
- Établir une posture pédagogique adaptée à la formation dev & IA.

**Contenu** : Règles de vérification, conventions techniques, structure du projet, interdictions.

---

### Étape 2 — Création de `explication.md`

**Fichier créé** : `/explication.md` (ce fichier)

**Pourquoi ?**
- Garder une trace écrite de tout ce qui est fait dans le projet.
- Comprendre **pourquoi** chaque commande a été exécutée et chaque code a été ajouté.
- Servir de référence pour réviser et comprendre la logique du projet.

---

### Étape 3 — Amélioration de `AGENTS.md`

**Fichier modifié** : `/AGENTS.md`

**Ajouts** :
1. **Règle n°2.5** — Obligation de mettre à jour `explication.md` après chaque action.
2. **Authentification JWT** — Détail du flux : `POST /api/auth` → token → stockage Pinia + localStorage → routes protégées.
3. **Gestion loading/error/empty** — Convention pour gérer les 3 états de chaque appel API avec `ref()`.

**Pourquoi ?**
- Garantir que `explication.md` reste à jour automatiquement.
- Documenter précisément le flux JWT car c'est le mécanisme d'auth central du projet.
- Standardiser la gestion des états asynchrones, un pattern récurrent en Vue.js.

---

### Étape 4 — Installation Docker + lancement API

**Commandes exécutées** :
```bash
sudo dnf install -y docker docker-compose
sudo systemctl enable --now docker
```

**Fichier modifié** : `movies-api/docker-compose.yml` — ajout de `:z` sur les volumes bind mounts pour compatibilité SELinux (Fedora).

**Commande de lancement** :
```bash
sudo docker compose up php
```

**Pourquoi ?**
- Docker est le moyen recommandé pour lancer l'API Symfony sans installer PHP/Composer localement.
- Le flag `:z` relabelle les volumes pour SELinux, nécessaire sur Fedora.
- L'API expose les films, notations, critiques, utilisateurs — tout le backend dont le frontend a besoin.

**Résultat** : API accessible sur `http://localhost:8000`, 23 539 films, pagination fonctionnelle.

---

### Étape 5 — Initialisation projet Vue.js + dépendances

**Commande exécutée** :
```bash
npm create vite@latest movies-frontend -- --template vue
```

**Dépendances installées** :
```bash
npm install vue-router@4 pinia axios @iconify/vue
```

**Pourquoi chaque dépendance ?**
- `vue-router@4` : gestionnaire de navigation entre les pages (Home, Détail film, Login...). La v4 est la version compatible Vue 3.
- `pinia` : state management officiel de Vue. Permet de stocker des données globales (utilisateur connecté, token JWT) accessibles depuis tous les composants.
- `axios` : librairie HTTP pour faire des appels API. Plus puissant que `fetch` natif : intercepteurs, timeout, annulation de requêtes.
- `@iconify/vue` : wrapper Vue pour Iconify, qui donne accès à des milliers d'icônes dont Phosphor Icons.

**Structure créée** :
```
src/
├── api/       → appels HTTP
├── router/    → navigation
├── stores/    → Pinia (état global)
├── views/     → pages
└── components/ → composants réutilisables
```

---

### Étape 6 — Création `.env` + instance Axios

**Fichier créé** : `movies-frontend/.env`

```env
VITE_API_URL=http://localhost:8000/api
```

**Explication syntaxe/logique** :
- `VITE_` est un préfixe **obligatoire** dans Vite. Sans ce préfixe, la variable n'est pas exposée au code frontend. C'est une mesure de sécurité : seules les variables explicitement préfixées sont accessibles côté client.
- `import.meta.env.VITE_API_URL` permet d'y accéder dans le code. `import.meta` est une API ES modules moderne, `env` donne accès aux variables d'environnement.

**Fichier créé** : `movies-frontend/src/api/axios.js`

```js
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})
```

**Explication syntaxe/logique** :
- `axios.create({...})` crée une **instance unique** d'Axios avec une configuration de base. Tous les appels API passeront par cette instance. Avantage : si l'URL de l'API change, on modifie un seul endroit.
- `baseURL` : préfixe automatiquement toutes les URLs. Au lieu d'écrire `axios.get('http://localhost:8000/api/movies')`, on écrira juste `api.get('/movies')`.
- `Content-Type: application/json` : indique au serveur qu'on envoie du JSON.

```js
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

**Explication syntaxe/logique** :
- Un **intercepteur** est une fonction qui s'exécute automatiquement avant chaque requête (request) ou après chaque réponse (response). C'est un middleware.
- `localStorage.getItem('token')` : lit le token JWT stocké dans le navigateur. `localStorage` persiste même après fermeture du navigateur.
- `Bearer ${token}` : format standard d'en-tête d'authentification JWT. Le serveur décode ce token pour identifier l'utilisateur.
- `return config` : **obligatoire** dans un intercepteur request, sinon la requête est bloquée.

```js
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)
```

**Explication syntaxe/logique** :
- L'intercepteur de réponse prend **deux callbacks** : le premier pour les succès, le deuxième pour les erreurs.
- `error.response?.status` : l'opérateur `?.` (optional chaining) évite une erreur si `response` est `undefined` (ex: erreur réseau sans réponse serveur).
- **401 Unauthorized** : le token est expiré ou invalide. On supprime le token du localStorage et on redirige vers la page de connexion.
- `Promise.reject(error)` : propage l'erreur pour qu'elle puisse être catchée par le code appelant si besoin.

```js
export default api
```

**Explication syntaxe/logique** :
- `export default` : exporte l'instance pour pouvoir l'importer dans d'autres fichiers avec `import api from '@/api/axios'`. Un seul export par défaut par fichier.

---

### Étape 7 — Création du store d'authentification (Pinia)

**Fichier créé** : `movies-frontend/src/stores/auth.js`

**Pourquoi ?**
Pinia permet de stocker des données accessibles partout dans l'application sans avoir à les passer de parent à enfant. L'authentification est le cas d'usage parfait : on a besoin de savoir si l'utilisateur est connecté dans la navbar, dans le routeur, sur les pages de détails, etc.

**Explication syntaxe/logique** :
- `defineStore('auth', () => { ... })` : syntaxe "Setup Store" de Pinia (fortement recommandée avec Vue 3). On écrit le store exactement comme un composant Vue avec la Composition API.
- `const token = ref(...)` : état réactif (state). On l'initialise avec ce qu'il y a dans le `localStorage` pour que l'utilisateur reste connecté s'il rafraîchit la page.
- `const isAuthenticated = computed(...)` : valeur calculée (getter). Elle renvoie `true` si le token existe, `false` sinon. Elle se met à jour toute seule.
- `async function login(...)` : action (action). Fait l'appel HTTP, stocke le token si succès, ou stocke un message d'erreur si échec.
- `loading` et `error` : gèrent l'état visuel du formulaire (afficher un spinner pendant la requête, afficher le message d'erreur).
- `return { ... }` : on expose les variables et fonctions pour pouvoir les utiliser dans les composants.

---

### Étape 8 — Sauvegarde des consignes du projet

**Fichier créé** : `/CONSIGNES.md`

**Pourquoi ?**
Pour séparer les règles système de l'IA (`AGENTS.md`) du sujet exact de l'exercice fourni par le formateur. Ça permet d'avoir un fichier de référence propre pour valider les critères de réussite.

---

### Étape 9 — Configuration de Vue Router et initialisation de l'application

**Fichier modifié** : `vite.config.js`
- Ajout de l'alias `@` qui pointe vers le dossier `src/`.
- **Pourquoi ?** Au lieu d'écrire `../../../components/Bouton.vue`, on peut écrire `@/components/Bouton.vue`. C'est plus lisible et standard en Vue.js.

**Fichiers créés** : `src/views/HomeView.vue` et `src/views/LoginView.vue`
- Ce sont des composants basiques qui serviront de "Pages" pour notre application.
- **Logique Vue.js** : En Vue, il n'y a pas de vraies "pages" HTML séparées (c'est une Single Page Application). On utilise simplement des composants (les Vues) que l'on charge et décharge dynamiquement.

**Fichier créé** : `src/router/index.js`
- **Explication syntaxe/logique** :
  - `createRouter({...})` : Crée l'instance du routeur. On y définit toutes les URLs possibles de l'application (`routes: [{ path: '/', component: HomeView }]`).
  - `createWebHistory()` : Utilise l'API History du navigateur pour avoir de belles URLs (ex: `/login` au lieu de `/#/login`).
  - `router.beforeEach((to, from) => { ... })` : C'est le **Navigation Guard**. Avant chaque changement d'URL, cette fonction s'exécute.
  - Dedans, on vérifie `to.meta.requiresAuth`. Si une page a besoin d'être connecté et que l'utilisateur ne l'est pas (`!authStore.isAuthenticated`), on annule la navigation et on retourne `{ name: 'login' }` (ce qui redirige l'utilisateur de force).

**Fichier modifié** : `src/main.js`
```javascript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'

const app = createApp(App)
app.use(createPinia()) // 1. Active Pinia
app.use(router)        // 2. Active le routeur
app.mount('#app')      // 3. Monte l'application
```
- **Pourquoi ?** C'est le fichier point d'entrée de l'application. On doit explicitement dire à notre application Vue (`app`) d'utiliser les plugins Pinia et Router avant de la "monter" (l'afficher) dans le navigateur.

**Fichier modifié** : `src/App.vue`
```vue
<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView />
</template>
```
- **Explication syntaxe/logique** : J'ai supprimé tout le code de démarrage (le logo Vite, le HelloWorld).
- `<RouterView />` est un composant spécial de `vue-router`. C'est la "fenêtre" où le routeur va injecter la page demandée. Si tu es sur `/`, il injectera `HomeView`. Si tu es sur `/login`, il le remplacera par `LoginView`.

---

### Étape 10 — Création du fichier de suivi des compétences (`skills.md`)

**Fichier créé** : `/skills.md`

**Pourquoi ?**
L'objectif est d'analyser a posteriori comment les choix techniques normaux et standards de ce projet Vue.js répondent aux compétences attendues de la formation. L'approche est d'expliquer (à la première personne) les choix pour les présenter au formateur.

---

### Étape 11 — Implémentation de la page de connexion (`LoginView.vue`)

**Fichier modifié** : `movies-frontend/src/views/LoginView.vue`

**Objectif de l'étape** : Construire une vraie page de connexion fonctionnelle, connectée au store Pinia `auth`, avec gestion des états `loading` et `error`.

**Code ajouté (logique)** :
- `import { ref } from 'vue'` : `ref()` crée une variable réactive en Composition API.
- `import { useRouter } from 'vue-router'` : permet de naviguer par code après une action.
- `import { useAuthStore } from '@/stores/auth'` : donne accès au store global d'authentification.

**Explication syntaxe/logique Vue.js** :
- `const email = ref('')` et `const password = ref('')` : on stocke les champs du formulaire dans des refs réactives.
- `@submit.prevent="handleSubmit"` :
  - `@submit` écoute l'événement de soumission du formulaire.
  - `.prevent` évite le rechargement complet de la page (comportement HTML natif), indispensable dans une SPA.
- `v-model="email"` et `v-model="password"` : binding bidirectionnel entre l'input et la donnée JavaScript.
- `async function handleSubmit()` + `await authStore.login(...)` : on attend la réponse API de login avant de décider la suite.
- `if (isLoggedIn) router.push({ name: 'home' })` : redirection vers l'accueil uniquement en cas de succès.
- `v-if="authStore.error"` : affiche le message d'erreur uniquement si l'état d'erreur est présent.
- `:disabled="authStore.loading"` : désactive le bouton pendant la requête pour éviter les doubles soumissions.
- `{{ authStore.loading ? 'Connexion...' : 'Se connecter' }}` : affichage conditionnel du texte du bouton selon l'état.

**Code ajouté (UI/UX)** :
- Formulaire accessible (labels associés via `for`/`id`, types d'input appropriés, `autocomplete`).
- Retour utilisateur clair (message d'erreur, bouton désactivé en chargement).

**Vérification technique** :
```bash
npm run build
```
- Résultat : build OK, compilation Vite réussie sans erreur.

---

### Étape 12 — Implémentation du listing films (store + composant + vue)

**Fichier créé** : `movies-frontend/src/stores/movies.js`

**Pourquoi ?**
Séparer la logique d'appel API des composants visuels. La vue reste lisible, et la gestion des données (chargement, erreur, résultats) est centralisée dans Pinia.

**Explication syntaxe/logique Vue.js** :
- `defineStore('movies', () => { ... })` : store dédié au domaine "films".
- `const movies = ref([])` : tableau réactif des films.
- `const loading = ref(false)` et `const error = ref(null)` : pattern standard pour gérer les états asynchrones.
- `async function fetchMovies(...)` : action asynchrone qui appelle l'API.
- `const { data } = await api.get('/movies', { params: ... })` : destructuring de la réponse Axios, puis lecture des données Hydra (`data.member`, `data.totalItems`).
- `catch` : message d'erreur utilisateur propre sans exposer les détails techniques.

**Fichier créé** : `movies-frontend/src/components/MovieCard.vue`

**Pourquoi ?**
Valider l'approche composant : une carte film réutilisable, simple et découplée de la page.

**Explication syntaxe/logique Vue.js** :
- `defineProps({ movie: { ... } })` : le composant reçoit un objet `movie` depuis son parent.
- `{{ movie.title }}` / `{{ movie.year }}` : interpolation de données dans le template.
- Le composant ne fait pas d'appel HTTP : il se concentre uniquement sur l'affichage.

**Fichier modifié** : `movies-frontend/src/views/HomeView.vue`

**Pourquoi ?**
Afficher une vraie fonctionnalité métier : le listing de films depuis l'API.

**Explication syntaxe/logique Vue.js** :
- `onMounted(() => { ... })` : hook de cycle de vie exécuté au montage de la vue, idéal pour le premier chargement API.
- `v-if / v-else-if / v-else` : rendu conditionnel des 3 états indispensables : `loading`, `error`, `empty/success`.
- `v-for="movie in moviesStore.movies" :key="movie.id"` : boucle réactive pour générer une `MovieCard` par film, avec clé stable.
- `@click="loadMovies(1)"` sur le bouton "Réessayer" : permet de relancer la requête après une erreur avec une logique centralisée.

**Vérification technique** :
```bash
npm run build
```
- Résultat : build OK après ajout du listing.

---

### Étape 13 — Correction 401 + Pagination réutilisable

**Fichiers modifiés** :
- `movies-frontend/src/api/axios.js`
- `movies-frontend/src/main.js`
- `movies-frontend/src/views/HomeView.vue`

**Fichier créé** :
- `movies-frontend/src/components/Pagination.vue`

**Pourquoi ?**
- Respecter la règle `AGENTS.md` : en cas de `401`, il faut faire une vraie déconnexion + redirection (`/login`).
- Respecter `CONSIGNES.md` : fournir un composant `Pagination.vue` réutilisable avec les paramètres `page` / `itemsPerPage`.

**Explication syntaxe/logique Vue.js** :
- Dans `axios.js`, j'ai ajouté `setUnauthorizedHandler(handler)` pour enregistrer un callback global exécuté lors d'une réponse `401`.
- Dans `main.js`, je branche ce callback sur le store d'auth :
  - `authStore.logout()` vide le token dans Pinia + `localStorage`.
  - `router.push({ name: 'login' })` redirige l'utilisateur vers la page de connexion.
- Dans `Pagination.vue` :
  - `defineProps(...)` reçoit `currentPage`, `totalItems`, `itemsPerPage`.
  - `defineEmits(['page-change'])` permet au composant enfant de notifier le parent quand on change de page.
  - `computed(() => Math.ceil(...))` calcule `totalPages` de façon réactive.
  - Les boutons `Précédent/Suivant` sont désactivés intelligemment en première/dernière page.
- Dans `HomeView.vue` :
  - `currentPage` est stockée dans `ref(1)`.
  - `loadMovies(page)` centralise l'appel API avec `page` et `itemsPerPage`.
  - `@page-change="loadMovies"` branche la pagination au chargement réel des films.

**Vérification technique** :
```bash
npm run build
```
- Résultat : build OK après correction 401 + pagination.

---

### Étape 14 — Création d'une NavBar et ajout de Phosphor Icons

**Fichier créé** : `movies-frontend/src/components/NavBar.vue`  
**Fichier modifié** : `movies-frontend/src/App.vue`

**Pourquoi ?**
- Un projet web SPA nécessite une navigation persistante en haut ou sur le côté.
- La `NavBar` permet de voir si l'utilisateur est connecté et de centraliser le bouton de déconnexion.
- Cela valide la consigne "Utiliser Phosphor Icons via Iconify" dans l'UI.

**Explication syntaxe/logique Vue.js** :
- `import { Icon } from '@iconify/vue'` : composant global fourni par l'écosystème Iconify pour charger n'importe quelle icône de n'importe quel set à la volée.
- `<Icon icon="ph:film-strip" />` : le préfixe `ph:` indique qu'on cible spécifiquement la collection Phosphor Icons.
- `authStore.isAuthenticated` : on l'utilise dans un `<template v-if="...">` pour afficher le bouton de déconnexion conditionnellement.
- Dans `App.vue` : la `NavBar` est placée au-dessus du `RouterView`. Le routeur va donc remplacer les pages de `RouterView` en gardant la `NavBar` intacte.

**Vérification technique** :
```bash
npm run build
```
- Résultat : build OK.

---

### Étape 15 — Création des wireframes HTML pour Figma

**Fichiers créés** :
- `wireframe/home.html` — Page listing des films
- `wireframe/detail.html` — Page détail d'un film
- `wireframe/login.html` — Page de connexion

**Pourquoi ?**
- `CONSIGNES.md` exige des wireframes avant le développement.
- Ces fichiers HTML sont conçus pour être importés dans Figma via le plugin **html.to.design**.
- Une fois dans Figma, chaque élément (bouton, carte, input) devient un calque éditable.

**Comment les utiliser ?**
1. Ouvrir chaque `.html` dans le navigateur.
2. Utiliser l'extension Chrome **html.to.design** pour capturer la page.
3. Coller le résultat dans un nouveau document Figma.
4. Les éléments seront automatiquement convertis en calques Figma éditables.

**Contenu de chaque wireframe** :
- `home.html` : NavBar, grille de 6 MovieCard (avec placeholder affiche, titre, année), pagination.
- `detail.html` : NavBar (état connecté), header film (affiche + infos + synopsis), section critique (avec warning "connecté requis").
- `login.html` : NavBar, carte de connexion centrée (email, password, bouton submit, hint comptes test).

---

### Étape 16 — Initialisation Git

**Fichiers créés** :
- `/.gitignore` (à la racine du projet)

**Pourquoi ?**
- Versionner le projet pour pouvoir le partager et suivre l'historique.
- Protéger les fichiers sensibles (`.env.local`) et les dossiers lourds (`node_modules/`, `vendor/`, `dist/`, `var/`).

**Contenu du `.gitignore`** :
- OS : `.DS_Store`, `__MACOSX/`
- IDE : `.vscode/`, `.idea/`
- Frontend : `movies-frontend/node_modules/`, `movies-frontend/dist/`, `movies-frontend/.env*`
- Backend : `movies-api/vendor/`, `movies-api/var/`, `movies-api/.env.local*`

**Commandes exécutées** :
```bash
git init -b main
git add .
git commit -m "feat: initialisation projet (frontend Vue 3 + backend Symfony)"
git remote add origin <url>
git push -u origin main
```

---

*Les prochaines étapes seront ajoutées ici au fur et à mesure.*
