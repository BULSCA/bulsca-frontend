<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getDocument } from '@/api/public'
import { useApi } from '@/composables/useApi'
import { usePageMetadata } from '@/composables/usePageMetadata'
import { pages } from '@/content/pages'
import { presentation } from '@/services/presentation'
import CommitteeProfileCard from '@/components/CommitteeProfileCard.vue'
import ContentSections from '@/components/ContentSections.vue'
import FreshersClubs from '@/components/FreshersClubs.vue'
import LegacyPhoto from '@/components/LegacyPhoto.vue'
import NavigationTile from '@/components/NavigationTile.vue'
import PageLayout from '@/components/PageLayout.vue'
import RecentCompetitionResults from '@/components/RecentCompetitionResults.vue'
import SafeLink from '@/components/SafeLink.vue'

const route = useRoute()
const page = computed(() => pages[String(route.meta.content)] || pages.about!)
usePageMetadata(() => page.value.title)
const welfare = computed(() => page.value === pages.welfare)
const competitions = computed(() => page.value === pages.competitions)
const tiled = computed(() => competitions.value || page.value === pages.involved)
const championshipTitle = computed(() => presentation.config.value.championship_campaign?.title)
const { data, execute, clear } = useApi((signal: AbortSignal) =>
  getDocument('committee', signal, { season: 'current' }),
)
const officer = computed(() =>
  data.value?.data.entries?.find((member) => member.role_label?.toLowerCase().includes('welfare')),
)
watch(
  welfare,
  (active) => {
    if (active) void execute()
    else clear()
  },
  { immediate: true },
)
</script>

<template>
  <PageLayout
    :title="page.title"
    :subtitle="page.subtitle"
    :banner-photo="page.bannerPhoto"
    :banner-logo="page.bannerLogo"
  >
    <RecentCompetitionResults v-if="competitions" />
    <p v-if="page.intro">{{ page.intro }}</p>
    <nav v-if="page.links && tiled" class="navigation-tiles" aria-label="Related pages">
      <NavigationTile
        v-for="link in page.links"
        :key="link.url"
        :title="(link.url === '/competitions/championships' && championshipTitle) || link.label"
        :to="link.url"
        :image="link.image"
      />
    </nav>
    <ContentSections v-if="page.sections" :sections="page.sections">
      <template #after="{ index }">
        <div v-if="page.sections?.[index]?.photos" class="flex flex-wrap justify-center gap-4 my-4">
          <LegacyPhoto
            v-for="photo in page.sections[index].photos"
            :key="photo"
            :src="photo"
            alt=""
            loading="lazy"
            class="w-full max-w-80 rounded object-cover"
          />
        </div>
        <FreshersClubs v-if="page.sections?.[index]?.id === 'lifesaving'" />
        <CommitteeProfileCard
          v-if="welfare && officer && page.sections?.[index]?.id === 'welcome'"
          :member="officer"
        />
      </template>
    </ContentSections>
    <nav
      v-if="page.links && !tiled"
      :class="welfare ? 'navigation-tiles' : 'quick-links'"
      aria-label="Related pages"
    >
      <template v-for="link in page.links" :key="link.url">
        <NavigationTile v-if="welfare" :title="link.label" :to="link.url" />
        <SafeLink v-else :to="link.url">{{ link.label }}</SafeLink>
      </template>
    </nav>
  </PageLayout>
</template>
