import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import { setUnauthorizedHandler } from '@/api/axios'
import { useAuthStore } from '@/stores/auth'
import './style.css'
import App from './App.vue'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)         // Active Pinia (State management)
app.use(router)        // Active Vue Router (Navigation)

const authStore = useAuthStore(pinia)
setUnauthorizedHandler(() => {
  authStore.logout()

  if (router.currentRoute.value.name !== 'login') {
    router.push({ name: 'login' })
  }
})

app.mount('#app')      // Attache l'application à la balise <div id="app"> de index.html
