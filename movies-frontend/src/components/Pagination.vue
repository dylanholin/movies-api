<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: {
    type: Number,
    required: true
  },
  totalItems: {
    type: Number,
    required: true
  },
  itemsPerPage: {
    type: Number,
    default: 12
  }
})

const emit = defineEmits(['page-change'])

const totalPages = computed(() => {
  if (props.totalItems === 0) {
    return 1
  }

  return Math.ceil(props.totalItems / props.itemsPerPage)
})

const isFirstPage = computed(() => props.currentPage <= 1)
const isLastPage = computed(() => props.currentPage >= totalPages.value)

function goToPage(page) {
  if (page < 1 || page > totalPages.value || page === props.currentPage) {
    return
  }

  emit('page-change', page)
}
</script>

<template>
  <nav class="pagination" aria-label="Pagination des films">
    <button type="button" :disabled="isFirstPage" @click="goToPage(currentPage - 1)">
      Précédent
    </button>

    <span>Page {{ currentPage }} / {{ totalPages }}</span>

    <button type="button" :disabled="isLastPage" @click="goToPage(currentPage + 1)">
      Suivant
    </button>
  </nav>
</template>

<style scoped>
.pagination {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
}

button {
  border: 1px solid #d0d0d0;
  border-radius: 8px;
  background: #fff;
  padding: 0.5rem 0.8rem;
  cursor: pointer;
}

button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
