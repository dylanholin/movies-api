<script setup>
import { onMounted, ref } from 'vue'
import MovieCard from '@/components/MovieCard.vue'
import Pagination from '@/components/Pagination.vue'
import { useMoviesStore } from '@/stores/movies'

const moviesStore = useMoviesStore()
const currentPage = ref(1)
const itemsPerPage = 12

async function loadMovies(page = 1) {
  currentPage.value = page
  await moviesStore.fetchMovies({ page, itemsPerPage })
}

onMounted(() => {
  loadMovies(1)
})
</script>

<template>
  <main class="home-page">
    <header class="top">
      <h1>Films</h1>
      <p class="subtitle">Découverte de films depuis l'API Symfony.</p>
    </header>

    <p v-if="moviesStore.loading" class="state">Chargement des films...</p>

    <section v-else-if="moviesStore.error" class="state error">
      <p>{{ moviesStore.error }}</p>
      <button type="button" @click="loadMovies(1)">Réessayer</button>
    </section>

    <p v-else-if="moviesStore.movies.length === 0" class="state">Aucun film trouvé.</p>

    <section v-else class="movies-grid">
      <MovieCard v-for="movie in moviesStore.movies" :key="movie.id" :movie="movie" />
    </section>

    <Pagination
      v-if="!moviesStore.loading && moviesStore.totalItems > itemsPerPage"
      :current-page="currentPage"
      :items-per-page="itemsPerPage"
      :total-items="moviesStore.totalItems"
      @page-change="loadMovies"
    />
  </main>
</template>

<style scoped>
.home-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.25rem;
}

.top {
  margin-bottom: 1rem;
}

.subtitle {
  color: #4f4f4f;
  margin-top: 0.35rem;
}

.state {
  border: 1px solid #dddddd;
  border-radius: 8px;
  padding: 0.8rem;
  background: #fafafa;
}

.error {
  border-color: #f3b7b7;
  background: #fff2f2;
}

.error button {
  margin-top: 0.6rem;
  border: 0;
  border-radius: 8px;
  padding: 0.55rem 0.8rem;
  background: #111827;
  color: #fff;
}

.movies-grid {
  display: grid;
  gap: 0.9rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}
</style>
