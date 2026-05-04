import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    }
  ]
})

// Navigation Guard : s'exécute avant chaque changement de page
router.beforeEach((to, from) => {
  // On récupère le store ici (dans la fonction) pour s'assurer que Pinia est déjà initialisé
  const authStore = useAuthStore()

  // Si la route de destination (to) nécessite d'être connecté ET que l'utilisateur ne l'est pas
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Redirection de force vers la page de login
    return { name: 'login' }
  }
})

export default router
