<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')

async function handleSubmit() {
  const isLoggedIn = await authStore.login(email.value, password.value)

  if (isLoggedIn) {
    router.push({ name: 'home' })
  }
}
</script>

<template>
  <main class="login-page">
    <section class="login-card">
      <h1>Connexion</h1>
      <p class="hint">Connecte-toi avec un compte de test: test1@test.com / password</p>

      <form class="login-form" @submit.prevent="handleSubmit">
        <label for="email">Email</label>
        <input
          id="email"
          v-model="email"
          type="email"
          name="email"
          autocomplete="email"
          required
        />

        <label for="password">Mot de passe</label>
        <input
          id="password"
          v-model="password"
          type="password"
          name="password"
          autocomplete="current-password"
          required
        />

        <p v-if="authStore.error" class="error">{{ authStore.error }}</p>

        <button type="submit" :disabled="authStore.loading">
          {{ authStore.loading ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>
    </section>
  </main>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 2rem;
}

.login-card {
  width: 100%;
  max-width: 420px;
  border: 1px solid #d6d6d6;
  border-radius: 10px;
  padding: 1.5rem;
  background: #fff;
}

.hint {
  margin-top: 0.25rem;
  color: #4f4f4f;
  font-size: 0.95rem;
}

.login-form {
  margin-top: 1rem;
  display: grid;
  gap: 0.75rem;
}

label {
  font-weight: 600;
}

input {
  border: 1px solid #bdbdbd;
  border-radius: 8px;
  padding: 0.65rem 0.75rem;
  font: inherit;
}

.error {
  color: #b42318;
  font-size: 0.95rem;
  margin: 0.25rem 0;
}

button {
  margin-top: 0.5rem;
  border: none;
  border-radius: 8px;
  background: #111827;
  color: #fff;
  padding: 0.7rem 0.9rem;
  font-weight: 600;
  cursor: pointer;
}

button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
</style>
