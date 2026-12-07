<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { PublicEntry } from '@/api/public/types'
import {
  featuredCompetition,
  competitionDaysFromToday,
  competitionHighlightLink,
} from '@/services/competitionHighlights'
import { formatEventDate } from '@/utils/dates'
import { entryPath } from '@/utils/links'
import logo from '@/assets/blogo.png'
import SafeLink from './SafeLink.vue'
import LegacyPhoto from './LegacyPhoto.vue'

const props = defineProps<{ entries: PublicEntry[] }>()
const now = ref(new Date())
const competition = computed(() => featuredCompetition(props.entries, now.value))
const days = computed(() =>
  competition.value ? competitionDaysFromToday(competition.value, now.value) : Infinity,
)
const action = computed(() =>
  competition.value ? competitionHighlightLink(competition.value, now.value) : null,
)
let clock: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  clock = setInterval(() => {
    now.value = new Date()
  }, 60_000)
})
onBeforeUnmount(() => clearInterval(clock))
</script>

<template>
  <section v-if="competition && action" class="container-boast gap-6 text-center md:text-left">
    <LegacyPhoto :src="competition.image_url || logo" alt="" class="w-32 md:w-44" />
    <div>
      <p class="text-xl font-bold uppercase text-white">
        {{ days === 0 ? 'Today' : days < 0 ? 'See you next year!' : 'Upcoming Competition' }}
      </p>
      <h2 class="header header-larger header-white">
        <SafeLink :to="entryPath(competition)" class="text-white">{{ competition.title }}</SafeLink>
      </h2>
      <p v-if="days > 0" class="text-white">
        {{ formatEventDate(competition.date) }} ({{ days }} day{{ days === 1 ? '' : 's' }} to go!)
      </p>
      <SafeLink v-else :to="action.url" class="inline-block rounded bg-white px-4 py-2">
        {{ action.label }}
      </SafeLink>
    </div>
  </section>
</template>
