<script setup>
defineProps({
  movie: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="movie-card">
    <h2>{{ movie.title }}</h2>
    <p class="meta">{{ movie.year || 'Année inconnue' }}</p>
    <p class="plot">{{ movie.plot || 'Aucun résumé disponible.' }}</p>
  </article>
</template>

<style scoped>
.movie-card {
  border: 1px solid #e1e1e1;
  border-radius: 10px;
  padding: 1rem;
  background: #fff;
}

h2 {
  margin: 0;
  font-size: 1.05rem;
}

.meta {
  margin: 0.3rem 0 0.5rem;
  color: #555;
  font-size: 0.95rem;
}

.plot {
  margin: 0;
  color: #242424;
  line-height: 1.35;
}
</style>
