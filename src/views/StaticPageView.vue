<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useRoute } from 'vue-router'
import { pages } from '@/content/pages'
import ContentSections from '@/components/ContentSections.vue'
import SafeLink from '@/components/SafeLink.vue'
import PageLayout from '@/components/PageLayout.vue'
import AboutCopy from '@/content/pages/AboutCopy.vue'
import CompetitionsCopy from '@/content/pages/CompetitionsCopy.vue'
import ContactCopy from '@/content/pages/ContactCopy.vue'
import CreateClubCopy from '@/content/pages/CreateClubCopy.vue'
import DataDeletionCopy from '@/content/pages/DataDeletionCopy.vue'
import FreshersCopy from '@/content/pages/FreshersCopy.vue'
import GetInvolvedCopy from '@/content/pages/GetInvolvedCopy.vue'
import InclusionCopy from '@/content/pages/InclusionCopy.vue'
import SupportCopy from '@/content/pages/SupportCopy.vue'
import WelfareCopy from '@/content/pages/WelfareCopy.vue'

const body: Record<string, Component> = {
  about: AboutCopy,
  competitions: CompetitionsCopy,
  contact: ContactCopy,
  'create-club': CreateClubCopy,
  deletion: DataDeletionCopy,
  freshers: FreshersCopy,
  involved: GetInvolvedCopy,
  inclusion: InclusionCopy,
  support: SupportCopy,
  welfare: WelfareCopy,
}
const route = useRoute()
const key = computed(() => String(route.meta.content))
const page = computed(() => pages[key.value] || pages.about!)
const content = computed(() => body[key.value])
</script>

<template>
  <PageLayout
    :title="page.title"
    :subtitle="page.subtitle"
    :banner-photo="page.bannerPhoto"
    :banner-logo="page.bannerLogo"
    full-width
  >
    <component :is="content" v-if="content" />
    <div v-else class="container-responsive legacy-copy">
      <p v-if="page.intro">{{ page.intro }}</p>
      <ContentSections v-if="page.sections" :sections="page.sections" />
      <nav v-if="page.links?.length" class="quick-links" aria-label="Related pages">
        <SafeLink v-for="link in page.links" :key="link.url" :to="link.url">{{
          link.label
        }}</SafeLink>
      </nav>
    </div>
  </PageLayout>
</template>
