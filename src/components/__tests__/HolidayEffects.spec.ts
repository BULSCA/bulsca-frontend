import { mount, type VueWrapper } from '@vue/test-utils'
import { defineComponent, h, nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import HolidayBannerEffects from '@/components/HolidayBannerEffects.vue'
import HolidayConfetti from '@/components/HolidayConfetti.vue'
import { provideHolidayEffects } from '@/composables/useHolidayEffects'

let wrapper: VueWrapper | undefined
const confetti = () => document.querySelector('.holiday-confetti')

function show(at: string, reducedMotion = false) {
  vi.setSystemTime(new Date(at))
  const motion = Object.assign(new EventTarget(), { matches: reducedMotion })
  vi.stubGlobal('matchMedia', () => motion)
  wrapper = mount(
    defineComponent({
      setup() {
        provideHolidayEffects()
        return () => [h(HolidayBannerEffects), h(HolidayConfetti)]
      },
    }),
  )
  return { banner: wrapper, motion }
}

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('public holiday effects', () => {
  it('changes from the snowman to New Year artwork and removes the confetti after five seconds', async () => {
    const { banner } = show('2026-12-31T23:59:00Z')
    await nextTick()
    expect(banner.find('canvas.holiday-snow').exists()).toBe(true)
    expect(banner.get('img').attributes('src')).toContain('christmas-snowman')
    await vi.advanceTimersByTimeAsync(60_000)
    expect(banner.find('canvas.holiday-snow').exists()).toBe(false)
    expect(banner.get('img').attributes('src')).toContain('new-year')
    expect(confetti()?.children).toHaveLength(150)
    await vi.advanceTimersByTimeAsync(5000)
    expect(confetti()).toBeNull()
  })

  it.each([
    ['2027-02-14T12:00:00Z', 'valentines'],
    ['2027-03-31T12:00:00Z', 'easter'],
    ['2027-10-31T12:00:00Z', 'halloween'],
  ])('places both sets of corner artwork on %s', async (at, occasion) => {
    const { banner } = show(at, true)
    await nextTick()
    expect(banner.get('.holiday-banner-effects').attributes('data-occasion')).toBe(occasion)
    expect(banner.findAll('.holiday-art--left, .holiday-art--right')).toHaveLength(2)
    expect(confetti()).toBeNull()
  })

  it('responds to changes in reduced motion and cleans up on unmount', async () => {
    const { banner, motion } = show('2027-02-14T12:00:00Z')
    await nextTick()
    expect(confetti()).not.toBeNull()
    motion.matches = true
    motion.dispatchEvent(new Event('change'))
    await nextTick()
    expect(confetti()).toBeNull()
    expect(banner.findAll('img')).toHaveLength(2)
    motion.matches = false
    motion.dispatchEvent(new Event('change'))
    await nextTick()
    expect(confetti()).not.toBeNull()
    banner.unmount()
    wrapper = undefined
    expect(confetti()).toBeNull()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('keeps Christmas artwork with reduced motion and changes dates at London midnight', async () => {
    const december = show('2026-12-01T12:00:00Z', true)
    await nextTick()
    expect(december.banner.find('canvas.holiday-snow').exists()).toBe(false)
    expect(december.banner.find('img').exists()).toBe(true)
    december.banner.unmount()

    const { banner } = show('2026-10-24T23:30:00Z', true)
    await nextTick()
    expect(banner.get('.holiday-banner-effects').attributes('data-occasion')).toBe('halloween')
  })
})
