<script setup lang="ts">
import { computed, defineAsyncComponent, ref } from 'vue'
import { getCollection } from '@/api/public'
import type { PublicEntry } from '@/api/public/types'
import { useApi } from '@/composables/useApi'
import { clubLocation } from '@/utils/clubLocations'
import { entryPath } from '@/utils/links'
import LegacyPhoto from './LegacyPhoto.vue'
import logo from '@/assets/blogo.png'

const ClubMap = defineAsyncComponent(() => import('./ClubMap.vue'))
const { data, execute } = useApi(async (signal: AbortSignal) => {
  const first = await getCollection('clubs', signal)
  const remaining = await Promise.all(
    Array.from({ length: first.meta.last_page - 1 }, (_, index) =>
      getCollection('clubs', signal, { page: String(index + 2) }),
    ),
  )
  return { data: [first, ...remaining].flatMap((page) => page.data), meta: first.meta }
})
void execute()
const clubs = computed(() => data.value?.data || [])
const selected = ref<PublicEntry>()
const hasMap = computed(() => clubs.value.some(clubLocation))
</script>

<template>
  <h3 id="clubs" class="scroll-mt-24">Clubs</h3>
  <p>
    Lifesaving is provided by university clubs through their local branches.
    <template v-if="data?.meta.total">
      We currently have <strong>{{ data.meta.total }} active clubs</strong> across the UK, and were
      always looking to help setup more if one isn't available at your university.
    </template>
  </p>
  <p v-if="hasMap">
    You can find a list of our clubs below, clicking one will update the map. To find out more about
    a club click the "More" link.
  </p>
  <div v-if="clubs.length" class="freshers-clubs">
    <ul class="club-list">
      <li
        v-for="club in clubs"
        :key="club.id"
        :class="{ 'club-selected': selected?.id === club.id }"
      >
        <LegacyPhoto :src="club.image_url || logo" alt="" width="24" height="24" />
        <button
          v-if="clubLocation(club)"
          type="button"
          :aria-pressed="selected?.id === club.id"
          @click="selected = club"
        >
          {{ club.title }}
        </button>
        <span v-else>{{ club.title }}</span>
        <RouterLink :to="entryPath(club)" :aria-label="'More about ' + club.title">More</RouterLink>
      </li>
    </ul>
    <ClubMap v-if="hasMap" :clubs="clubs" :selected="selected" />
  </div>
  <RouterLink to="/get-involved/clubs">Browse all clubs</RouterLink>
</template>

<style scoped>
.freshers-clubs {
  display: grid;
  gap: 0.75rem;
  margin-block: 1.5rem;
}
.club-list li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: var(--color-bulsca-blue);
  color: white;
  border-bottom: 1px solid #fff4;
}
.club-list li.club-selected {
  background: var(--color-bulsca-red);
}
.club-list button {
  text-align: left;
  cursor: pointer;
}
.club-list a {
  margin-inline-start: auto;
  color: inherit;
}
@media (min-width: 768px) {
  .freshers-clubs {
    grid-template-columns: minmax(12rem, 30%) minmax(0, 1fr);
  }
}
</style>
