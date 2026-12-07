<script setup lang="ts">
import PageLayout from '@/components/PageLayout.vue'
import HomeCarousel from '@/components/HomeCarousel.vue'
import PageSection from '@/components/PageSection.vue'
import IconTextRow from '@/components/IconTextRow.vue'
import NavigationTile from '@/components/NavigationTile.vue'
import ChampionshipBand from '@/components/ChampionshipBand.vue'
import InstagramCarousel from '@/components/InstagramCarousel.vue'
import HomeCompetitionHighlight from '@/components/HomeCompetitionHighlight.vue'
import { useApi } from '@/composables/useApi'
import { getCollection } from '@/api/public'
import { presentation } from '@/services/presentation'
import { bundledImages } from '@/content/presentation'
const { data, execute } = useApi((signal: AbortSignal) => getCollection('highlights', signal))
void execute()
const config = presentation.config
const freshersTileImage = bundledImages[2]!.url
const clubsTileImage = bundledImages[0]!.url
</script>
<template>
  <PageLayout title="British Universities Lifesaving Clubs’ Association" home full-width>
    <template #hero><HomeCarousel :highlights="data?.data || []" /></template>
    <PageSection>
      <h1 class="sr-only">British Universities Lifesaving Clubs’ Association</h1>
      <div class="feature-rows">
        <IconTextRow title="Acting Governing Body" icon="announcement"
          ><p>
            BULSCA acts as the governing body for lifesaving sport while at University. We are an
            organisation overseeing the development of university lifesaving clubs, and ensure the
            smooth-running of an annual league.
          </p></IconTextRow
        >
        <IconTextRow title="By Students, For Students" icon="people" reverse
          ><p>
            The BULSCA committee is made up entirely of volunteers, either current students or
            graduates from higher education institutions.
          </p></IconTextRow
        >
        <IconTextRow title="Our aims" icon="growth"
          ><p>
            Our aims are to promote the training and development of lifesaving skills, to promote
            and develop lifesaving as a sport and to oversee competitive lifesaving between Higher
            Education institutions.
          </p></IconTextRow
        >
      </div>
      <nav class="navigation-tiles" aria-label="Explore BULSCA">
        <NavigationTile
          title="New to lifesaving?"
          to="/freshers"
          :image="freshersTileImage"
        /><NavigationTile title="Find a club" to="/get-involved/clubs" :image="clubsTileImage" />
      </nav>
    </PageSection>
    <HomeCompetitionHighlight :entries="data?.data || []" />
    <ChampionshipBand
      v-if="config.championship_campaign"
      :campaign="config.championship_campaign"
    />
    <InstagramCarousel />
  </PageLayout>
</template>
