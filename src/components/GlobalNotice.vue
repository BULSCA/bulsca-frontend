<script setup lang="ts">
import { computed } from 'vue'
import { getNotice } from '@/api/public'
import { useApi } from '@/composables/useApi'
import ContentSections from './ContentSections.vue'

const { data, execute } = useApi(getNotice)

const notice = computed(() => {
  const section = data.value?.data
  if (!section) return null
  const { paragraphs, bullets = [], html } = section
  if ([...paragraphs, ...bullets].some((text) => text.trim())) return section
  if (!html) return null

  const template = document.createElement('template')
  template.innerHTML = html
  const { content } = template
  return content.textContent?.trim() || content.querySelector('img[src]') ? section : null
})

void execute()
</script>
<template>
  <aside v-if="notice" class="global-notice" aria-label="BULSCA announcement">
    <ContentSections :sections="[notice]" />
  </aside>
</template>
