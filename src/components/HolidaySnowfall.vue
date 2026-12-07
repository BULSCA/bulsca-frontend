<script setup lang="ts">
import { onMounted, onScopeDispose, ref } from 'vue'

const canvas = ref<HTMLCanvasElement>()

onMounted(() => {
  const element = canvas.value
  if (!element) return

  let width = 0
  let height = 0
  let ratio = 0
  let context: CanvasRenderingContext2D | null = null
  let visible = typeof IntersectionObserver === 'undefined'
  let frame: number | undefined
  let previousTime: number | undefined

  function createFlake() {
    return {
      x: Math.random() * width,
      y: 0,
      radius: 1 + Math.floor(Math.random() * 3),
      speed: 60 + Math.random() * 120,
      drift: (Math.random() - 0.5) * 60,
    }
  }
  let flakes: ReturnType<typeof createFlake>[] = []

  function draw(now: number) {
    if (!context) return
    const seconds = previousTime === undefined ? 0 : Math.min((now - previousTime) / 1000, 0.05)
    previousTime = now
    context.clearRect(0, 0, width, height)
    context.beginPath()
    for (const flake of flakes) {
      flake.x = (flake.x + flake.drift * seconds + width) % width
      flake.y += flake.speed * seconds
      if (flake.y > height + flake.radius) Object.assign(flake, createFlake())
      context.moveTo(flake.x + flake.radius, flake.y)
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
    }
    context.fill()
    frame = requestAnimationFrame(draw)
  }

  function syncAnimation() {
    if (visible && !document.hidden && context && width && height) {
      if (frame === undefined) {
        previousTime = undefined
        frame = requestAnimationFrame(draw)
      }
    } else if (frame !== undefined) {
      cancelAnimationFrame(frame)
      frame = undefined
    }
  }

  const resize = () => {
    const nextWidth = element.clientWidth
    const nextHeight = element.clientHeight
    const nextRatio = Math.min(window.devicePixelRatio || 1, 2)
    if (nextWidth === width && nextHeight === height && nextRatio === ratio) return
    width = nextWidth
    height = nextHeight
    ratio = nextRatio
    if (width && height) {
      element.width = Math.round(width * ratio)
      element.height = Math.round(height * ratio)
      context = element.getContext('2d')
      if (context) {
        context.setTransform(ratio, 0, 0, ratio, 0, 0)
        context.fillStyle = '#ddd'
        const count = window.innerWidth > 1080 ? 500 : window.innerWidth > 500 ? 250 : 125
        flakes = Array.from({ length: count }, () => ({
          ...createFlake(),
          y: Math.random() * height,
        }))
      }
    }
    syncAnimation()
  }

  const sizeObserver =
    typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(resize)
  sizeObserver?.observe(element)
  const viewportObserver =
    typeof IntersectionObserver === 'undefined'
      ? undefined
      : new IntersectionObserver(([entry]) => {
          visible = !!entry?.isIntersecting
          syncAnimation()
        })
  viewportObserver?.observe(element)
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', syncAnimation)
  resize()

  onScopeDispose(() => {
    if (frame !== undefined) cancelAnimationFrame(frame)
    sizeObserver?.disconnect()
    viewportObserver?.disconnect()
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', syncAnimation)
  })
})
</script>

<template>
  <canvas ref="canvas" class="holiday-snow" />
</template>

<style scoped>
.holiday-snow {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .holiday-snow {
    display: none;
  }
}
</style>
