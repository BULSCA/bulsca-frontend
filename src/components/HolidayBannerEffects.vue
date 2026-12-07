<script setup lang="ts">
import { computed, inject } from 'vue'
import { holidayEffectsKey } from '@/composables/useHolidayEffects'
import type { Occasion } from '@/services/occasions'
import snowman from '@/assets/holidays/christmas-snowman.webp'
import newYear from '@/assets/holidays/new-year.webp'
import valentinesBalloons from '@/assets/holidays/valentines-balloons.webp'
import valentinesTree from '@/assets/holidays/valentines-treeheart.webp'
import easterLeft from '@/assets/holidays/easter-1.webp'
import easterRight from '@/assets/holidays/easter-2.webp'
import halloweenLeft from '@/assets/holidays/halloween-1.webp'
import halloweenRight from '@/assets/holidays/halloween-2.webp'
import HolidaySnowfall from './HolidaySnowfall.vue'

const holiday = inject(holidayEffectsKey, undefined)
const artwork: Partial<Record<Occasion, { left?: string; right?: string }>> = {
  christmas: { right: snowman },
  'new-year': { left: newYear },
  valentines: { left: valentinesBalloons, right: valentinesTree },
  easter: { left: easterLeft, right: easterRight },
  halloween: { left: halloweenLeft, right: halloweenRight },
}
const occasion = computed(() => holiday?.occasion.value)
const decoration = computed(() => (occasion.value ? artwork[occasion.value] : undefined))
</script>

<template>
  <div
    v-if="decoration"
    class="holiday-banner-effects"
    :data-occasion="occasion"
    aria-hidden="true"
  >
    <img
      v-if="decoration.left"
      class="holiday-art holiday-art--left"
      :src="decoration.left"
      alt=""
    />
    <img
      v-if="decoration.right"
      class="holiday-art holiday-art--right"
      :src="decoration.right"
      alt=""
    />
    <HolidaySnowfall v-if="occasion === 'christmas' && !holiday?.reducedMotion.value" />
  </div>
</template>

<style scoped>
.holiday-banner-effects {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.holiday-art {
  position: absolute;
  bottom: 0;
  max-width: min(150px, 25vw);
  max-height: min(150px, 35%);
  width: auto;
  height: auto;
  opacity: 0.9;
}

.holiday-art--left {
  left: 0;
}

.holiday-art--right {
  right: 0;
}
</style>
