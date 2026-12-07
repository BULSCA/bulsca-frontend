<script setup lang="ts">
import LegacyPhoto from '@/components/LegacyPhoto.vue'
import { computed } from 'vue'
import { presentation } from '@/services/presentation'
import RecentCompetitionResults from '@/components/RecentCompetitionResults.vue'
const championshipTitle = computed(
  () => presentation.config.value.championship_campaign?.title || 'Championships',
)
</script>

<template>
  <div class="legacy-copy">
    <RecentCompetitionResults />

    <div class="container-responsive">
      <div class="image-link-group">
        <div class="image-link" style="background-image: url(/storage/photos/IMG_4946.JPG)">
          <RouterLink to="/competitions/league" class="">Current League</RouterLink>
        </div>

        <div class="image-link" style="background-image: url(/storage/photos/DSC_0016.jpg)">
          <RouterLink to="/competitions/championships" class="">{{ championshipTitle }}</RouterLink>
        </div>
      </div>
      <br />

      <div class="image-link bulsca" style="">
        <RouterLink to="/competitions/previous-leagues">Previous Leagues</RouterLink>
      </div>
    </div>

    <br />

    <div class="container-boast">
      <div>
        <h2 class="header-white header header-bold uppercase mb-2">
          What makes a BULSCA Competition?
        </h2>
        <p class="text-white">
          BULSCA league competitions are all about enjoying the experience of competing, putting the
          skills you learn into practice and making new friends! Competitions provide the perfect
          opportunity for lifesavers to demonstrate their skills as a team and to see how they
          respond under pressure. Each league competition consists of two elements - SERCs and
          Speeds. Competitions are followed by food, results and a social - a great opportunity to
          make new friends, share knowledge, and celebrate successes!
        </p>
      </div>
    </div>

    <div class="container-responsive">
      <div class="grid md:grid-cols-2 grid-cols-1">
        <div class="flex flex-col justify-center">
          <h2 class="header header-large">
            SERCs
            <small class="text-sm text-slate-500">Simulated Emergency Response Competitions</small>
          </h2>
          <p class="">
            SERCs are the ultimate test of lifesavers’ skills, teamwork, and knowledge.
            <br />
            They carry greater weighting in the overall competition scoring than the speed events.
            <br /><br />
            In a set time, between two and three minutes, a team of four must assess the situation
            and then respond by rescuing and treating any number of casualties. A good team will
            prioritise the different casualties, treating those with the greatest need first.
            <br /><br />
            The scope of the incident depends largely on the writer’s imagination; in the past,
            incidents have ranged from the conventional drowning in a pool, or choking in a
            restaurant, to the more extreme such as a plane crash, a climbing accident or a ship
            sinking.
          </p>
        </div>

        <div class="flex items-center justify-center md:mt-0 mt-4">
          <LegacyPhoto src="/storage/photos/DSC_1201.jpg" loading="lazy" class="w-[90%]" alt="" />
        </div>
      </div>
    </div>

    <div class="container-responsive">
      <div class="grid md:grid-cols-2 grid-cols-1">
        <div class="flex items-center justify-center md:mb-0 mb-4">
          <LegacyPhoto src="/storage/photos/DSC_0335.jpg" loading="lazy" class="w-[90%]" alt="" />
        </div>
        <div class="flex flex-col justify-center">
          <h2 class="header header-large">Speeds</h2>
          <p class="">
            League competitions also consist of team speed relays. Speed events test the fitness of
            a lifesaver and their ability to use their skills quickly.
            <br /><br />
            Events include a Line Throw Relay, a Swim and Tow relay, and one additional speed event
            of the hosting club’s choice from the list below. Full details for each event can be
            found in the BULSCA Competition Manual.
            <br /><br />
            All BULSCA league competitions consist of a 4x12m Line throw and a 4x100m Swim &amp; Tow
            Relay.
            <br />The competition organiser can then choose one other event to count towards the
            league: <br /><br />
          </p>
          <ul class="list-disc list-inside">
            <li>a 4x50m Obstacle Relay</li>
            <li>a 4x25m Manikin Carry Relay</li>
            <li>a 4x50m Medley Relay.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
