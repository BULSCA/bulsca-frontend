<script setup lang="ts">
import { inject, shallowRef, watchEffect, type CSSProperties } from 'vue'
import { holidayEffectsKey } from '@/composables/useHolidayEffects'
import type { Occasion } from '@/services/occasions'

const holiday = inject(holidayEffectsKey, undefined)
const palettes: Partial<Record<Occasion, string[]>> = {
  'new-year': ['#ffd700', '#c0c0c0'],
  valentines: ['#ff69b4', '#ffb6c1', '#ffc0cb'],
  championships: ['#ffd700', '#c0c0c0', '#cd7f32'],
}
const pieces = shallowRef<CSSProperties[]>([])

watchEffect((onCleanup) => {
  const occasion = holiday?.occasion.value
  const colours = occasion ? palettes[occasion] : undefined
  if (!colours || holiday?.reducedMotion.value) {
    pieces.value = []
    return
  }

  pieces.value = Array.from({ length: 150 }, () => ({
    left: `${Math.random() * 100}%`,
    width: `${Math.random() * 10 + 5}px`,
    height: `${Math.random() * 10 + 5}px`,
    backgroundColor: colours[Math.floor(Math.random() * colours.length)],
    opacity: Math.random(),
    animationDuration: `${Math.random() * 3 + 2}s`,
    '--start-rotation': `${Math.random() * 360}deg`,
    '--end-rotation': `${Math.random() * 720}deg`,
  }))
  const timer = setTimeout(() => {
    pieces.value = []
  }, 5000)
  onCleanup(() => clearTimeout(timer))
})
</script>

<template>
  <Teleport v-if="pieces.length" to="body">
    <div class="holiday-confetti" aria-hidden="true">
      <span v-for="(style, index) in pieces" :key="index" :style="style" />
    </div>
  </Teleport>
</template>

<style scoped>
.holiday-confetti {
  position: fixed;
  inset: 0;
  z-index: 90;
  overflow: hidden;
  pointer-events: none;
}

.holiday-confetti span {
  position: absolute;
  top: -15px;
  animation: confetti-fall linear forwards;
}

@keyframes confetti-fall {
  from {
    transform: rotate(var(--start-rotation));
  }
  to {
    transform: translateY(calc(100dvh + 15px)) rotate(var(--end-rotation));
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .holiday-confetti {
    display: none;
  }
}
</style>
