<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { previewMode } from '@/config'
import { bundledImages } from '@/content/presentation'

const props = defineProps<{ src: string }>()
const failed = ref(false)
const fallback = bundledImages[1]!.url
const photo = computed(() => (previewMode || failed.value ? fallback : props.src))
watch(
  () => props.src,
  () => {
    failed.value = false
  },
)
</script>

<template>
  <img :src="photo" @error="failed = true" />
</template>
