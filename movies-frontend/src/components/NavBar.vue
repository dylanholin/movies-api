<script setup>
import { RouterLink, useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

function handleLogout() {
  authStore.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <nav class="navbar">
    <div class="nav-content">
      <div class="nav-brand">
        <Icon icon="ph:film-strip" class="brand-icon" />
        <RouterLink to="/" class="brand-name">SensCritique (Clone)</RouterLink>
      </div>

      <div class="nav-links">
        <template v-if="authStore.isAuthenticated">
          <span class="nav-item">Connecté</span>
          <button @click="handleLogout" class="btn-logout">
            <Icon icon="ph:sign-out" />
            Déconnexion
          </button>
        </template>
        <template v-else>
          <RouterLink :to="{ name: 'login' }" class="btn-login">
            <Icon icon="ph:user" />
            Se connecter
          </RouterLink>
        </template>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background: #111827;
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.nav-content {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1.25rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.brand-icon {
  font-size: 1.8rem;
  color: #facc15;
}

.brand-name {
  color: white;
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: bold;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.nav-item {
  color: #9ca3af;
  font-size: 0.9rem;
}

.btn-login, .btn-logout {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  font-size: 0.95rem;
}

.btn-login {
  background: #facc15;
  color: #111827;
}

.btn-logout {
  background: transparent;
  color: #fca5a5;
  border: 1px solid #fca5a5;
}

.btn-logout:hover {
  background: #fef2f2;
  color: #991b1b;
  border-color: #991b1b;
}
</style>
