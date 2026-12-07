<script setup lang="ts">
import { computed } from 'vue'
import { useApi } from '@/composables/useApi'
import { getDocument } from '@/api/public'
import WelfareOfficerCard from '@/components/CommitteeProfileCard.vue'
const { data, execute } = useApi((signal: AbortSignal) =>
  getDocument('committee', signal, { season: 'current' }),
)
void execute()
const officer = computed(() =>
  data.value?.data.entries?.find((member) => member.role_label?.toLowerCase().includes('welfare')),
)
</script>

<template>
  <div class="legacy-copy">
    <div class="container-responsive">
      <div class="flex flex-col md:flex-row gap-8 items-center md:items-start">
        <div class="md:flex-[2] flex-2">
          <div class="flex flex-col justify-center p-4">
            <h2>Welcome</h2>
            <p>
              to the Welfare Section of the BULSCA website where we have information, resources and
              contact information.
              <br /><br />
              The BULSCA committee appoints a welfare and inclusion officer who is responsible for
              competition access, welfare and inclusion.
              {{ officer?.title || 'The Welfare Officer' }} can be contacted using
              <RouterLink to="/contact-form?department=welfare" class="link"
                >our contact form</RouterLink
              >
              and you can meet them and the rest of the committee
              <RouterLink to="/get-involved/committee" class="link">here</RouterLink>.
            </p>
          </div>
        </div>

        <div v-if="officer" class="md:flex-1"><WelfareOfficerCard :member="officer" /></div>
      </div>
    </div>
    <div class="container-boast">
      <div class="flex flex-col justify-center">
        <p class="text-white text-2xl">
          We want university lifesaving to be a welcoming place for all and have a
          <strong>zero-tolerance</strong> policy for bullying, discrimination and harassment. Our
          approach to Diversity and Inclusion is outlined in our policy
          <RouterLink
            to="/resources/view/c1f8e739-5c93-4d5a-9341-f5a27632c12b"
            class="text-white no-underline hover:underline"
            >here</RouterLink
          >. However, welfare and inclusion are part of the culture of BULSCA. This means being
          considerate in the way we treat, communicate and involve one another in all our
          encounters.
        </p>
        <br />
        <br />
        <p class="text-white text-2xl">
          If you have any questions or concerns, or simply want to discuss any matter related to
          welfare or inclusion, please get in touch with the welfare officer using the contact form
          above.
        </p>
      </div>
    </div>

    <div class="container-responsive">
      <div class="image-link-group">
        <div class="image-link">
          <RouterLink to="/welfare/support-and-reporting" class=""
            >Support and Reporting</RouterLink
          >
        </div>
        <div class="image-link">
          <RouterLink to="/welfare/inclusion-and-accessibility" class=""
            >Inclusion and Accessibility</RouterLink
          >
        </div>
      </div>
    </div>
  </div>
</template>
