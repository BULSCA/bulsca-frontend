<script setup lang="ts">
import PageLayout from '@/components/PageLayout.vue'
import HomeCarousel from '@/components/HomeCarousel.vue'
import PageSection from '@/components/PageSection.vue'
import IconTextRow from '@/components/IconTextRow.vue'
import NavigationTile from '@/components/NavigationTile.vue'
import ChampionshipBand from '@/components/ChampionshipBand.vue'
import PublicCards from '@/components/PublicCards.vue'
import InstagramCarousel from '@/components/InstagramCarousel.vue'
import RequestError from '@/components/RequestError.vue'
import { useApi } from '@/composables/useApi'
import { getCollection } from '@/api/public'
import { presentation } from '@/services/presentation'
import { bundledImages } from '@/content/presentation'
const { data, loading, error, execute } = useApi((signal: AbortSignal) =>
  getCollection('highlights', signal),
)
void execute()
const config = presentation.config
</script>
<template>
  <PageLayout title="University lifesaving, together" home full-width>
    <template #hero><HomeCarousel :highlights="data?.data || []" /></template>
    <PageSection>
      <header class="home-intro">
        <p class="eyebrow">British Universities Life Saving Clubs’ Association</p>
      </header>
      <div class="feature-rows">
        <IconTextRow title="Acting Governing Body" icon="announcement"
          ><p>
            BULSCA acts as the governing body for lifesaving sport while at university. We oversee
            the development of university lifesaving clubs and the smooth running of an annual
            league.
          </p></IconTextRow
        >
        <IconTextRow title="By Students, For Students" icon="people" reverse
          ><p>
            The BULSCA committee is made up entirely of volunteers, either current students or
            graduates from higher education institutions.
          </p></IconTextRow
        >
        <IconTextRow title="Our Aims" icon="growth"
          ><p>
            Our aims are to promote the training and development of lifesaving skills, promote
            lifesaving as a sport and oversee competitive lifesaving between higher education
            institutions.
          </p></IconTextRow
        >
      </div>
      <nav class="navigation-tiles" aria-label="Explore BULSCA">
        <NavigationTile
          title="New to lifesaving?"
          to="/freshers"
          :image="bundledImages[2]!.url"
        /><NavigationTile
          title="Find a club"
          to="/get-involved/clubs"
          :image="bundledImages[0]!.url"
        />
      </nav>
    </PageSection>
    <ChampionshipBand
      v-if="config.championship_campaign"
      :campaign="config.championship_campaign"
    />
    <InstagramCarousel />
  </PageLayout>
</template>
