<script setup lang="ts">
import { computed, onMounted, onScopeDispose, ref, useId, watchEffect } from 'vue'
import { publicImageUrl } from '@/api/presentation'
import { getCollection } from '@/api/public'
import instagramIcon from '@/assets/social/instagram.png'
import { useApi } from '@/composables/useApi'
import { safeHref } from '@/utils/links'

const { data, execute } = useApi((signal: AbortSignal) => getCollection('social', signal))
void execute()

const posts = computed(() =>
  (data.value?.data ?? []).flatMap((entry) => {
    const image = entry.image_url
    const href = safeHref(entry.links?.[0]?.url)
    if (entry.kind !== 'social' || !publicImageUrl(image) || !href?.startsWith('https://'))
      return []

    const caption = entry.summary?.trim().replace(/\s+/g, ' ')
    const label = caption && caption.length > 120 ? `${caption.slice(0, 120)}…` : caption
    return [{ id: entry.id, image, href, label }]
  }),
)

const headingId = useId()
const trackId = useId()
const activeIndex = ref(0)
const hovered = ref(false)
const focused = ref(false)
const reducedMotion = ref(false)
const documentHidden = ref(false)
const swipeStart = ref<Touch | null>(null)
let rotation: ReturnType<typeof setTimeout> | undefined

function scheduleRotation() {
  clearTimeout(rotation)
  const count = posts.value.length
  if (
    count < 2 ||
    hovered.value ||
    focused.value ||
    reducedMotion.value ||
    documentHidden.value ||
    swipeStart.value
  )
    return
  rotation = setTimeout(() => showSlide(activeIndex.value + 1), 4000)
}

function showSlide(index: number) {
  const count = posts.value.length
  if (!count) return
  activeIndex.value = (index + count) % count
  scheduleRotation()
}

watchEffect(scheduleRotation)
onScopeDispose(() => clearTimeout(rotation))

onMounted(() => {
  const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
  const updateMotion = () => {
    reducedMotion.value = motion?.matches ?? false
  }
  const updateVisibility = () => {
    documentHidden.value = document.hidden
  }
  updateMotion()
  updateVisibility()
  motion?.addEventListener('change', updateMotion)
  document.addEventListener('visibilitychange', updateVisibility)
  onScopeDispose(() => {
    motion?.removeEventListener('change', updateMotion)
    document.removeEventListener('visibilitychange', updateVisibility)
  })
})

function focusPost(event: FocusEvent, index: number) {
  if (event.currentTarget instanceof HTMLElement && event.currentTarget.matches(':focus-visible')) {
    showSlide(index)
  }
}

function pauseForFocus(event: FocusEvent) {
  focused.value = event.target instanceof HTMLElement && event.target.matches(':focus-visible')
}

function leaveCarousel(event: FocusEvent) {
  if (
    event.currentTarget instanceof HTMLElement &&
    event.relatedTarget instanceof Node &&
    event.currentTarget.contains(event.relatedTarget)
  )
    return
  focused.value = false
}

function startSwipe(event: TouchEvent) {
  swipeStart.value = event.touches.length === 1 ? (event.touches[0] ?? null) : null
}

function finishSwipe(event: TouchEvent) {
  const start = swipeStart.value
  swipeStart.value = null
  const end = event.changedTouches[0]
  if (!start || !end || end.identifier !== start.identifier || posts.value.length < 2) return

  const horizontal = end.clientX - start.clientX
  const vertical = end.clientY - start.clientY
  if (Math.abs(horizontal) < 40 || Math.abs(horizontal) <= Math.abs(vertical)) return
  if (event.cancelable) event.preventDefault()
  showSlide(activeIndex.value + (horizontal < 0 ? 1 : -1))
}

function hideBrokenImage(event: Event) {
  if (event.currentTarget instanceof HTMLImageElement) event.currentTarget.hidden = true
}
</script>

<template>
  <section
    v-if="posts.length"
    class="instagram-carousel"
    :aria-labelledby="headingId"
    @focusin="pauseForFocus"
    @focusout="leaveCarousel"
  >
    <h2 :id="headingId">Latest from the BULSCA Instagram</h2>
    <div
      class="instagram-viewport"
      @mouseenter="hovered = true"
      @mouseleave="hovered = false"
      @touchstart.passive="startSwipe"
      @touchend="finishSwipe"
      @touchcancel="swipeStart = null"
    >
      <ul :id="trackId" class="instagram-track" :style="{ '--active-slide': activeIndex }">
        <li v-for="(post, index) in posts" :key="post.id">
          <a
            :class="['instagram-thumbnail', { 'is-active': index === activeIndex }]"
            :href="post.href"
            :aria-label="
              post.label ? `Instagram post — ${post.label}` : `Open Instagram post ${index + 1}`
            "
            target="_blank"
            rel="noopener noreferrer"
            @focus="focusPost($event, index)"
          >
            <span>View on Instagram</span>
            <img
              :key="post.image"
              :src="post.image"
              alt=""
              class="instagram-photo"
              width="320"
              height="320"
              loading="lazy"
              decoding="async"
              @error="hideBrokenImage"
            />
            <span class="instagram-badge" aria-hidden="true">
              <img :src="instagramIcon" alt="" width="20" height="20" />
            </span>
          </a>
        </li>
      </ul>
      <template v-if="posts.length > 1">
        <button
          type="button"
          class="instagram-arrow instagram-arrow--previous"
          aria-label="Previous Instagram post"
          :aria-controls="trackId"
          @click="showSlide(activeIndex - 1)"
        />
        <button
          type="button"
          class="instagram-arrow instagram-arrow--next"
          aria-label="Next Instagram post"
          :aria-controls="trackId"
          @click="showSlide(activeIndex + 1)"
        />
      </template>
    </div>
    <div v-if="posts.length > 1" class="instagram-dots">
      <button
        v-for="(post, index) in posts"
        :key="post.id"
        type="button"
        :aria-label="`Show Instagram post ${index + 1}`"
        :aria-current="index === activeIndex ? 'true' : undefined"
        :aria-controls="trackId"
        @click="showSlide(index)"
      />
    </div>
  </section>
</template>

<style scoped>
.instagram-carousel {
  --slide-width: min(350px, 100vw);
  padding-block: 3rem;
  background: white;
  text-align: center;
}

.instagram-carousel h2 {
  margin: 0.5rem 1rem 1.5rem;
  font-size: 1.25rem;
  font-weight: 600;
}

.instagram-viewport {
  position: relative;
  overflow: clip;
  touch-action: pan-y pinch-zoom;
}

.instagram-track {
  display: flex;
  margin: 0;
  margin-inline-start: calc((100% - var(--slide-width)) / 2);
  padding: 1rem 0;
  list-style: none;
  transform: translateX(calc(-1 * var(--active-slide) * var(--slide-width)));
  transition: transform 500ms ease-out;
}

.instagram-track li {
  flex: 0 0 var(--slide-width);
  padding-inline: 1rem;
}

.instagram-thumbnail {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: var(--site-radius);
  background: white;
  box-shadow: 0 18px 30px -13px #0005;
  opacity: 0.6;
  transform: scale(0.9);
  transition:
    opacity 500ms,
    transform 500ms;
}

.instagram-thumbnail:hover {
  opacity: 0.8;
}

.instagram-thumbnail.is-active,
.instagram-thumbnail:focus-visible {
  opacity: 1;
  transform: scale(1);
}

.instagram-thumbnail:focus-visible {
  outline: 3px solid var(--color-bulsca-blue);
  outline-offset: 3px;
}

.instagram-track:has(:focus-visible),
.instagram-track:has(:focus-visible) .instagram-thumbnail {
  transition: none;
}

.instagram-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.instagram-photo[hidden] {
  display: none;
}

.instagram-badge {
  position: absolute;
  inset: 0.5rem 0.5rem auto auto;
  padding: 0.5rem;
  border-radius: 50%;
  background: #ffffffe6;
}

.instagram-arrow {
  position: absolute;
  inset-block-start: 50%;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  transform: translateY(-50%);
  border-radius: 50%;
  background: #fffc;
  color: var(--site-ink);
  box-shadow: 0 8px 16px #0002;
  cursor: pointer;
}

.instagram-arrow:hover {
  background: white;
}

.instagram-arrow::before {
  content: '';
  width: 0.55rem;
  height: 0.55rem;
  border-inline-start: 2px solid;
  border-block-end: 2px solid;
  transform: translateX(0.12rem) rotate(45deg);
}

.instagram-arrow--previous {
  inset-inline-start: 1rem;
}

.instagram-arrow--next {
  inset-inline-end: 1rem;
}

.instagram-arrow--next::before {
  transform: translateX(-0.12rem) rotate(225deg);
}

.instagram-dots {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  margin: 1rem 1rem 0.5rem;
}

.instagram-dots button {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background: #d1d5db;
  cursor: pointer;
  transition: background-color 150ms;
}

.instagram-dots button:hover,
.instagram-dots [aria-current='true'] {
  background: var(--color-bulsca-blue);
}

@media (prefers-reduced-motion: reduce) {
  .instagram-track,
  .instagram-thumbnail {
    transition: none;
  }
}
</style>
