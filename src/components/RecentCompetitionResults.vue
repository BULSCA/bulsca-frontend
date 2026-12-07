<script setup lang="ts">
import { computed } from 'vue'
import { getCollection } from '@/api/public'
import { useApi } from '@/composables/useApi'
import { competitionDaysFromToday } from '@/services/competitionHighlights'
import SafeLink from './SafeLink.vue'

const { data, execute } = useApi((signal: AbortSignal) =>
  getCollection('competitions', signal, { recent_results: '1' }),
)
void execute()
const recent = computed(() =>
  data.value?.data.find((entry) => {
    const days = competitionDaysFromToday(entry, new Date())
    return entry.results_link && days >= -7 && days <= 0
  }),
)
</script>

<template>
  <SafeLink v-if="recent?.results_link" :to="recent.results_link.url" class="recent-results">
    {{ recent.title.replace(/\s+\d{4}$/, '') }} results are now available!
  </SafeLink>
</template>

<style scoped>
.recent-results {
  display: block;
  padding: 0.9rem 1rem;
  background: var(--color-bulsca-red);
  color: white;
  text-align: center;
  font-weight: 700;
}
</style>
