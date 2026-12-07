import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, expect, it, vi } from 'vitest'
import { getNotice } from '@/api/public'
import type { ContentSection } from '@/api/public/types'
import GlobalNotice from '@/components/GlobalNotice.vue'

vi.mock('@/api/public', () => ({ getNotice: vi.fn() }))
enableAutoUnmount(afterEach)

const cases: [string, Partial<ContentSection> | null, boolean][] = [
  ['missing notice', null, false],
  ['empty message', { html: '' }, false],
  ['whitespace', { html: ' \n ' }, false],
  ['blank rich text', { html: '<p>&nbsp;<br></p>' }, false],
  ['rich text', { html: '<p><strong>Published notice</strong></p>' }, true],
  ['image only', { html: '<img src="/announcement.png" alt="Announcement">' }, true],
  ['paragraph', { paragraphs: ['Published notice'] }, true],
  ['bullet', { bullets: ['Published notice'] }, true],
]

it.each(cases)('sets banner visibility for %s', async (_label, body, visible) => {
  const data = body && { heading: 'Notice', paragraphs: [' '], ...body }
  vi.mocked(getNotice).mockResolvedValueOnce({ data })
  const wrapper = mount(GlobalNotice)
  await flushPromises()
  expect(wrapper.find('.global-notice').exists()).toBe(visible)
})
