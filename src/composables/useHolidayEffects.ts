import {
  computed,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  type InjectionKey,
  type Ref,
} from 'vue'
import { occasionForDay, type Occasion } from '@/services/occasions'
import { presentation } from '@/services/presentation'
import { londonDay } from '@/utils/dates'

interface HolidayEffectsState {
  occasion: Readonly<Ref<Occasion | null>>
  reducedMotion: Readonly<Ref<boolean>>
}

export const holidayEffectsKey: InjectionKey<HolidayEffectsState> = Symbol('holiday effects')

export function provideHolidayEffects() {
  const day = ref(londonDay(new Date()))
  const reducedMotion = ref(true)
  const occasion = computed(() =>
    occasionForDay(day.value, presentation.config.value.championship_campaign),
  )
  provide(holidayEffectsKey, { occasion, reducedMotion })

  let media: MediaQueryList | undefined
  let clock: ReturnType<typeof setInterval> | undefined
  const updateDay = () => {
    day.value = londonDay(new Date())
  }
  const updateMotion = () => {
    reducedMotion.value = media?.matches ?? false
  }

  onMounted(() => {
    media = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    updateMotion()
    updateDay()
    clock = setInterval(updateDay, 60_000)
    document.addEventListener('visibilitychange', updateDay)
    media?.addEventListener('change', updateMotion)
  })

  onBeforeUnmount(() => {
    clearInterval(clock)
    document.removeEventListener('visibilitychange', updateDay)
    media?.removeEventListener('change', updateMotion)
  })
}
