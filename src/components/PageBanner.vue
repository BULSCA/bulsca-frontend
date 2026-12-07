<script setup lang="ts">
import { computed, onMounted, ref, shallowRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSiteLogo } from '@/composables/useHolidayEffects'
import { presentation } from '@/services/presentation'
import HolidayBannerEffects from './HolidayBannerEffects.vue'
import { previewMode } from '@/config'
const props = defineProps<{
  title: string
  subtitle?: string
  pageKey?: string
  photo?: string
  mark?: string
}>()
const route = useRoute()
const logo = useSiteLogo()
const image = shallowRef(presentation.choose(props.pageKey || route.path))
const photoFailed = ref(false)
const markFailed = ref(false)
const preferredPhoto = computed(() =>
  !previewMode && !photoFailed.value ? props.photo : undefined,
)
const bannerPhoto = computed(() => preferredPhoto.value || image.value?.url)
watch(
  () => props.photo,
  () => {
    photoFailed.value = false
  },
)
watch(
  () => props.mark,
  () => {
    markFailed.value = false
  },
)
watch(
  () => props.pageKey || route.path,
  (page) => {
    image.value = presentation.choose(page)
  },
)
onMounted(() => {
  void presentation.ensure()
})
function failed() {
  if (preferredPhoto.value) photoFailed.value = true
  else if (image.value)
    image.value = presentation.imageFailed(props.pageKey || route.path, image.value)
}
</script>
<template>
  <header class="page-banner" :data-image-id="image?.id">
    <img
      v-if="bannerPhoto"
      :key="bannerPhoto"
      class="hero-photo"
      :src="bannerPhoto"
      alt=""
      aria-hidden="true"
      fetchpriority="high"
      @error="failed"
    />
    <div class="hero-shade" />
    <HolidayBannerEffects />
    <div class="page-banner-content">
      <img
        class="banner-logo"
        :src="(!previewMode && !markFailed && mark) || logo"
        alt=""
        aria-hidden="true"
        @error="markFailed = true"
      />
      <div>
        <h1>{{ title }}</h1>
        <p v-if="subtitle">{{ subtitle }}</p>
      </div>
    </div>
  </header>
</template>
