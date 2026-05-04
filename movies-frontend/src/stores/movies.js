import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/api/axios'

export const useMoviesStore = defineStore('movies', () => {
  const movies = ref([])
  const totalItems = ref(0)
  const loading = ref(false)
  const error = ref(null)

  async function fetchMovies({ page = 1, itemsPerPage = 12, title = '' } = {}) {
    loading.value = true
    error.value = null

    try {
      const { data } = await api.get('/movies', {
        params: {
          page,
          itemsPerPage,
          title: title || undefined
        }
      })

      movies.value = data.member ?? []
      totalItems.value = data.totalItems ?? 0
    } catch (err) {
      movies.value = []
      totalItems.value = 0
      error.value = 'Impossible de charger les films pour le moment.'
    } finally {
      loading.value = false
    }
  }

  return {
    movies,
    totalItems,
    loading,
    error,
    fetchMovies
  }
})
