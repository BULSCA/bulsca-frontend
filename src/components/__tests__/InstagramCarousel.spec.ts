import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getCollection } from '@/api/public'
import type { PublicEntry } from '@/api/public/types'
import InstagramCarousel from '@/components/InstagramCarousel.vue'

vi.mock('@/api/public', () => ({
  getCollection: vi.fn<typeof import('@/api/public').getCollection>(),
}))

const posts: PublicEntry[] = ['first', 'second'].map((id) => ({
  id,
  slug: id,
  kind: 'social',
  title: 'BULSCA community update',
  summary: `Caption for ${id}`,
  image_url: `https://images.example.test/${id}.jpg`,
  links: [{ label: 'View update', url: `https://www.instagram.com/p/${id}/` }],
}))

let wrapper: VueWrapper
const activePost = () => wrapper.get('.instagram-thumbnail.is-active')

async function show(entries = posts) {
  vi.mocked(getCollection).mockResolvedValue({
    data: entries,
    meta: { current_page: 1, last_page: 1, total: entries.length },
  })
  wrapper = mount(InstagramCarousel)
  await flushPromises()
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
})

afterEach(() => {
  wrapper?.unmount()
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Instagram carousel', () => {
  it('uses the social feed and loops every four seconds', async () => {
    await show()
    expect(getCollection).toHaveBeenCalledWith('social', expect.any(AbortSignal))
    expect(wrapper.get('h2').text()).toBe('Latest from the BULSCA Instagram')
    expect(activePost().attributes('href')).toBe(posts[0]!.links![0]!.url)
    expect(activePost().get('.instagram-photo').attributes('src')).toBe(posts[0]!.image_url)
    expect(activePost().attributes('aria-label')).toContain(posts[0]!.summary)

    await vi.advanceTimersByTimeAsync(3999)
    expect(activePost().attributes('href')).toBe(posts[0]!.links![0]!.url)
    await vi.advanceTimersByTimeAsync(1)
    expect(activePost().attributes('href')).toBe(posts[1]!.links![0]!.url)
    await vi.advanceTimersByTimeAsync(4000)
    expect(activePost().attributes('href')).toBe(posts[0]!.links![0]!.url)
  })

  it('wraps with the arrows, jumps with the dots, and restarts the autoplay timer', async () => {
    await show()
    await wrapper.get('button[aria-label="Previous Instagram post"]').trigger('click')
    expect(activePost().attributes('href')).toBe(posts[1]!.links![0]!.url)
    await wrapper.get('button[aria-label="Next Instagram post"]').trigger('click')
    expect(activePost().attributes('href')).toBe(posts[0]!.links![0]!.url)

    await vi.advanceTimersByTimeAsync(3000)
    const secondDot = wrapper.get('button[aria-label="Show Instagram post 2"]')
    await secondDot.trigger('click')
    expect(secondDot.attributes('aria-current')).toBe('true')
    await vi.advanceTimersByTimeAsync(3999)
    expect(activePost().attributes('href')).toBe(posts[1]!.links![0]!.url)
    await vi.advanceTimersByTimeAsync(1)
    expect(activePost().attributes('href')).toBe(posts[0]!.links![0]!.url)
  })

  it('changes slides on horizontal swipes and leaves vertical gestures alone', async () => {
    await show()
    const viewport = wrapper.get('.instagram-viewport')
    const start = { identifier: 1, clientX: 200, clientY: 200 }
    await viewport.trigger('touchstart', { touches: [start] })
    await viewport.trigger('touchend', { changedTouches: [{ ...start, clientY: 120 }] })
    expect(activePost().attributes('href')).toBe(posts[0]!.links![0]!.url)
    await viewport.trigger('touchstart', { touches: [start] })
    await viewport.trigger('touchend', { changedTouches: [{ ...start, clientX: 120 }] })
    expect(activePost().attributes('href')).toBe(posts[1]!.links![0]!.url)
    await viewport.trigger('touchstart', { touches: [start] })
    await viewport.trigger('touchend', { changedTouches: [{ ...start, clientX: 280 }] })
    expect(activePost().attributes('href')).toBe(posts[0]!.links![0]!.url)
  })

  it('restarts autoplay when selecting the already active dot', async () => {
    await show()
    await vi.advanceTimersByTimeAsync(3000)
    const activeDot = wrapper.get('button[aria-current="true"]')
    await activeDot.trigger('click')
    await vi.advanceTimersByTimeAsync(3999)
    expect(activePost().attributes('href')).toBe(posts[0]!.links![0]!.url)
    await vi.advanceTimersByTimeAsync(1)
    expect(activePost().attributes('href')).toBe(posts[1]!.links![0]!.url)
  })

  it('pauses on hover and honours changes to the reduced motion preference', async () => {
    const motion = Object.assign(new EventTarget(), { matches: true })
    vi.stubGlobal('matchMedia', () => motion)
    await show()
    await vi.advanceTimersByTimeAsync(4000)
    expect(activePost().attributes('href')).toBe(posts[0]!.links![0]!.url)

    const viewport = wrapper.get('.instagram-viewport')
    await viewport.trigger('mouseenter')
    motion.matches = false
    motion.dispatchEvent(new Event('change'))
    await vi.advanceTimersByTimeAsync(4000)
    expect(activePost().attributes('href')).toBe(posts[0]!.links![0]!.url)
    await viewport.trigger('mouseleave')
    await vi.advanceTimersByTimeAsync(4000)
    expect(activePost().attributes('href')).toBe(posts[1]!.links![0]!.url)
  })

  it('hides the section when the feed has no usable thumbnails and links', async () => {
    await show([
      { ...posts[0]!, image_url: 'javascript:alert(1)' },
      { ...posts[1]!, links: [] },
    ])
    expect(wrapper.find('section').exists()).toBe(false)
  })
})
