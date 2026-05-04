# Validation des Compétences (Dev & IA)

> **Objectif** : Ce document explique comment le projet d'API Films (frontend Vue.js) permet de valider naturellement certaines compétences de ma formation.
>
> Les justifications sont rédigées à la première personne ("je") et se basent sur les choix techniques et l'architecture mis en place dans le projet, sans avoir forcé le code artificiellement.

---

## Liste des compétences analysées

## Progression actuelle (preuves déjà présentes dans le code)

- **Importer et exporter des modules** — ✅
  - Je le fais déjà dans tout le projet (`import { ref } from 'vue'`, `import router from './router'`, `export default api`, `export const useAuthStore ...`).

- **Installer un package npm / Ajouter une dépendance** — ✅
  - Je l'ai fait via `npm install vue-router@4 pinia axios @iconify/vue`.

- **Lancer un script avec npm** — ✅
  - J'utilise `npm run build` et `npm run dev` sur le projet.

- **Faire un appel HTTP avec axios** — ✅
  - Je l'utilise dans le store d'authentification avec `await api.post('/auth', { email, password })`.
  - Je l'utilise aussi dans le store `movies` avec `await api.get('/movies', { params })` pour afficher un vrai listing.

- **Expliquer la notion de promesses** — ✅
  - Je l'applique avec `async/await` dans `login()` et `handleSubmit()`.

- **Constater la différence Vanilla JS vs Vue.js** — ✅
  - Dans `LoginView.vue`, j'utilise le binding `v-model` et `v-if` au lieu de manipuler le DOM manuellement.

- **Découvrir Vue.js avec des fonctionnalités simples** — ✅
  - L'application Vue est montée, le routeur fonctionne, et la page de connexion est interactive.

- **Comprendre le concept de SPA** — ✅
  - La navigation est gérée par `vue-router` et `RouterView`, sans rechargement complet de page.

- **Connaître la différence entre `let` et `const`** — ✅
  - Je privilégie `const` partout, et je réserve `let` aux cas de réassignation nécessaire.

- **Connaissance du rôle de `this`** — ✅ (explication théorique prête)
  - Le projet en Composition API limite l'usage de `this`; je peux expliquer précisément la différence fonction classique vs arrow function.

- **Prendre en main les Vue DevTools** — 🟡
  - À valider en démonstration navigateur (inspection composants + store Pinia).

- **Stocker la donnée dans `data` de Vue** — 🟡 (adaptation Vue 3)
  - Je travaille en Composition API (`ref`/`reactive`) qui remplace `data()` en Vue 3. Explication prête pour le formateur.

- **Créer un composant Vue / Props / Boucles `v-for`** — ✅
  - Je l'ai validé avec `MovieCard.vue` (composant), `Pagination.vue` (composant réutilisable), `defineProps(...)` (props) et la boucle `v-for` dans `HomeView.vue`.

- **Créer un script npm personnalisé** — 🟡
  - Faisable ensuite via une commande dédiée dans `package.json` (si exigé par ton référentiel).

- **Ajouter une dépendance Vue tierce (ex: leaflet)** — ✅
  - L'intégration d'`@iconify/vue` dans la `NavBar` avec le composant `<Icon />` valide cette compétence de gestion de packages tiers.

- **Mettre en ligne le site** — 🟡
  - À valider à la fin avec un déploiement du dossier `dist/`.

### ES6+ & JavaScript Moderne
- **Connaître la différence entre 'let' et 'const'**
  - **Dans le projet** : Dans mes stores Pinia et composants Vue 3 (Composition API), j'utilise systématiquement `const` pour déclarer mes variables réactives (`const token = ref(null)`). Je n'utilise `let` que pour les compteurs de boucles ou variables vouées à être réassignées de façon primitive.
  - **Explication** : J'expliquerai que `const` empêche la réassignation de la référence (garantissant l'intégrité de mes stores/composants) alors que `let` permet la réassignation temporelle. Je privilégie toujours `const` par défaut pour éviter les mutations accidentelles.

- **Connaissance du rôle de 'this'**
  - **Dans le projet** : Grâce à l'utilisation de Vue 3 et de la Composition API (`<script setup>`), je n'ai presque plus besoin d'utiliser `this`. Tout est basé sur des fonctions et des fermetures (closures).
  - **Explication** : J'expliquerai qu'en fonction classique, `this` dépend du contexte d'appel (qui appelle la fonction ?). En Arrow function (que j'utilise dans mes intercepteurs Axios par exemple : `(config) => { ... }`), `this` est lié au contexte englobant (lexical scope), ce qui évite les pertes de contexte habituelles en JS.

- **Importer et exporter des modules**
  - **Dans le projet** : J'utilise massivement les imports/exports ES6 : `import { ref } from 'vue'`, `import api from '@/api/axios'`, `export const useAuthStore = ...`, `export default api`.
  - **Explication** : C'est le fondement de mon architecture Vite. Je démontrerai comment j'ai séparé la configuration Axios, le routeur et les stores en modules distincts pour la maintenabilité.

- **Utilisation du "destructuring"**
  - **Dans le projet** : Je l'utiliserai couramment, notamment lors de la récupération des données Axios (`const { data } = await api.get('/movies')`) ou des props de composants.

### Vue.js & Architecture Frontend
- **Différence entre JavaScript "Vanilla" et Vue.js**
  - **Explication** : Je montrerai que là où en Vanilla je devrais écrire `document.getElementById('titre').innerText = titre`, en Vue j'utilise le binding déclaratif `{{ titre }}` et la réactivité de Vue se charge de mettre à jour le DOM quand la donnée change.

- **Outils de développement (Vue DevTools)**
  - **Dans le projet** : Indispensable pour inspecter l'état de mes stores Pinia (voir si le token JWT est bien présent) et l'arbre de mes composants.

- **Découvrir Vue.js / Stocker la donnée**
  - **Explication (Adaptée à Vue 3)** : La consigne mentionne l'objet `data` (syntaxe Vue 2 / Options API). Dans mon projet, j'utilise Vue 3 Composition API avec `ref()` et `reactive()`. J'expliquerai à mon formateur que `const state = ref(...)` est l'équivalent moderne et plus performant de l'ancien objet `data() { return { ... } }`.

- **Comprendre l'approche composants & Passer de la donnée**
  - **Dans le projet** : J'aurai des composants comme `<MovieCard />` ou `<Pagination />`.
  - **Explication** : Je montrerai comment la page "Home" boucle sur les films et passe la donnée à `<MovieCard :movie="film" />` via les **props**. J'expliquerai que ça permet la réutilisabilité (je peux utiliser `MovieCard` sur la page d'accueil et sur la page de collection de l'utilisateur).

- **Boucler sur de la data avec Vue**
  - **Dans le projet** : J'utilise la directive `v-for="movie in movies" :key="movie.id"` dans ma page de listing.

### Concept Web & SPA
- **Décrire le concept de Single Page App (SPA)**
  - **Explication** : Mon projet Vue est une SPA gérée par `vue-router`. J'expliquerai que le navigateur charge un seul fichier `index.html`, et que c'est le JavaScript qui réécrit le DOM au clic sur un lien, sans recharger la page complète. Je contrasterai avec Symfony (le backend du projet) qui, s'il gérait les vues, renverrait une nouvelle page HTML complète à chaque clic.

- **Différencier web mobile du mobile natif**
  - **Explication** : Je pourrai expliquer que mon projet Vue est du "Web mobile" (accessible via navigateur). Une application "Native" serait codée en Kotlin/Swift pour les stores d'applications. Une "Hybride" (ex: Capacitor) encapsulerait mon code Vue.js dans une coquille native.

### NPM & Écosystème
- **Installer un package npm / Ajouter une dépendance**
  - **Dans le projet** : J'ai installé `vue-router`, `pinia`, `axios` et `@iconify/vue` via la ligne de commande `npm install`.

- **Créer et Lancer un script NPM**
  - **Dans le projet** : J'utilise `npm run dev` (défini dans le `package.json` par Vite) pour lancer mon serveur de développement.

### Appels API & Asynchrone
- **Faire un appel http avec axios**
  - **Dans le projet** : Axios est central. L'instance unique configurée dans `src/api/axios.js` gère tous les appels, l'injection du JWT et les erreurs 401.

- **Expliquer la notion de promesses**
  - **Dans le projet** : J'utilise massivement `async / await` qui est le sucre syntaxique des promesses.
  - **Explication** : J'expliquerai que `await api.get('/movies')` met en pause l'exécution de la fonction asynchrone le temps que le serveur réponde, sans bloquer le reste de l'interface (ce qui permet d'afficher un spinner de chargement).

### Mise en ligne
- **Mettre en ligne le site**
  - **Dans le projet** : Bien que ce soit une application locale (API sur localhost:8000), le frontend produit un dossier `dist/` avec `npm run build` qui contient les fichiers statiques (HTML/JS/CSS) prêts à être hébergés sur n'importe quel serveur (Vercel, Netlify, ou un simple serveur Nginx).
