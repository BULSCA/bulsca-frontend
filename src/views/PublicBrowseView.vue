<script setup lang="ts">
import PageLayout from '@/components/PageLayout.vue'
import { computed, defineAsyncComponent, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCollection, getDocument, type CollectionEndpoint, type DetailEndpoint, type Params } from '@/api/public'
import type { DocumentResponse, PublicCollection } from '@/api/public/types'
import { browsePages } from '@/content/browse'
import { championshipLinks, championshipSections, pages } from '@/content/pages'
import { ApiFailure } from '@/api/errors'
import { useApi } from '@/composables/useApi'
import RequestError from '@/components/RequestError.vue'
import PublicCards from '@/components/PublicCards.vue'
import PublicTable from '@/components/PublicTable.vue'
import ContentSections from '@/components/ContentSections.vue'
import SafeLink from '@/components/SafeLink.vue'
import DocumentAccess from '@/components/DocumentAccess.vue'
import RecentCompetitionResults from '@/components/RecentCompetitionResults.vue'
import NavigationTile from '@/components/NavigationTile.vue'
import { clubLocation } from '@/utils/clubLocations'
import archives from '@/content/championships.json'
import { publicImageUrl } from '@/api/presentation'
import { usePageMetadata } from '@/composables/usePageMetadata'
const route = useRoute()
const ClubMap = defineAsyncComponent(() => import('@/components/ClubMap.vue'))
const router = useRouter()
const definition = computed(() => browsePages[String(route.meta.browse)]!)
const advancedKeys = ['year', 'location', 'author', 'cas_min', 'cas_max', 'group'] as const
const advanced = ref<Record<string, string>>({})
const query = computed<Record<string, string>>(() => ({ ...Object.fromEntries(advancedKeys.map(key => [key, typeof route.query[key] === 'string' ? String(route.query[key]) : ''])), tags: typeof route.query.tags === 'string' ? route.query.tags : '', q: typeof route.query.q === 'string' ? route.query.q : '', tag: typeof route.query.tag === 'string' ? route.query.tag : '',
  page: String(Number.isSafeInteger(Number(route.query.page)) && Number(route.query.page) > 0 ? Number(route.query.page) : 1) }))
const params = computed<Params>(() => ({ ...Object.fromEntries(Object.entries(route.params).map(([key, value]) => [key, String(value)])),
  season: String(route.params.season || 'current') }))
const { data, error, loading, execute, clear } = useApi<PublicCollection | DocumentResponse, []>((signal: AbortSignal) =>
  definition.value.mode === 'collection'
    ? getCollection(definition.value.endpoint as CollectionEndpoint, signal, { ...query.value, tag_names: selectedTagQuery.value })
    : getDocument(definition.value.endpoint as DetailEndpoint, signal, params.value))
const collection = computed(() => data.value && Array.isArray(data.value.data) ? data.value as PublicCollection : null)
const document = computed(() => data.value && !Array.isArray(data.value.data) ? (data.value as DocumentResponse).data : null)
const isCurrentCommittee = computed(() => route.name === 'committee-current')
const title = computed(() => (isCurrentCommittee.value ? undefined : document.value?.title) || definition.value.title)
usePageMetadata(() => title.value, () => document.value?.summary || definition.value.intro)
const archive = computed(() => definition.value.endpoint === 'championship' && !document.value ? archives[String(route.params.year) as keyof typeof archives] : undefined)
const displayError = computed(() => error.value?.status === 404
  ? new ApiFailure('server', 'We could not load this information. The item may not exist, or this service may not be available yet.', 404, error.value.requestId)
  : error.value)
const search = ref(query.value.q)
const selectedTagQuery = computed(() => Array.isArray(route.query.tag)
  ? route.query.tag.filter((tag): tag is string => typeof tag === 'string' && tag.length > 0).slice(0, 30)
  : [])
const selectedTags = ref<string[]>([])
let timer: ReturnType<typeof setTimeout> | undefined
const load = () => execute()
watch([() => `${String(route.name)}:${JSON.stringify(route.params)}`, () => JSON.stringify([query.value, selectedTagQuery.value])], ([identity], previous) => {
  if (identity !== previous?.[0]) clear()
  search.value = query.value.q
  selectedTags.value = query.value.tag ? [query.value.tag] : selectedTagQuery.value.slice()
  advanced.value = Object.fromEntries(advancedKeys.map(key => [key, query.value[key] || '']))
  void load()
}, { immediate: true })
function searchNow() {
  clearTimeout(timer)
  const tags = selectedTags.value.slice(0, 30)
  void router.replace({ path: route.path, query: {
    ...route.query,
    ...Object.fromEntries(Object.entries(advanced.value).map(([key, value]) => [key, value === '' ? undefined : String(value)])),
    q: search.value || undefined,
    tags: tags.length ? undefined : route.query.tags,
    tag: tags.length > 1 ? tags : tags[0],
    page: undefined,
  } })
}
function debounce() { clearTimeout(timer); timer = setTimeout(searchNow, 300) }
onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <PageLayout :title="title" :subtitle="definition.subtitle" :busy="loading">
    <RecentCompetitionResults v-if="route.name === 'seasons'" />
    <nav aria-label="Breadcrumb"><RouterLink to="/">Home</RouterLink> / {{ definition.title }}</nav>
    <h2 v-if="definition.endpoint === 'clubs'" class="header">Active Clubs</h2>
    <p v-if="definition.intro && definition.endpoint !== 'championships'" class="page-description">{{ definition.intro }}</p>
    <template v-if="definition.endpoint === 'championships'">
      <nav class="navigation-tiles" aria-label="Championship information">
        <NavigationTile v-for="link in championshipLinks" :key="link.url" :title="link.label" :to="link.url" :image="link.image" />
      </nav>
      <a href="#previous">Looking for previous years?</a>
      <ContentSections :sections="championshipSections" />
    </template>
    <p v-if="definition.endpoint === 'sercs'" class="page-description">
      <strong>Please note:</strong> Packs may not accurately reflect how a SERC ran on the day.
      Last minute changes often occur, that are not included here. Packs are for training and guidance
      but should not be used to critique writers, officials or organisers.
    </p>
    <nav class="quick-links" aria-label="Related pages"><SafeLink v-for="link in definition.links" :key="link.url" :to="link.url">{{ link.label }}</SafeLink></nav>
    <form v-if="definition.endpoint === 'resource-pages' || definition.endpoint === 'resource-page'" class="search-form" role="search" @submit.prevent="router.push({ name: 'resource-search', query: { q: search || undefined } })">
      <label>Search resources <input v-model="search" class="form-control" type="search" placeholder="Search..." /></label>
      <button type="submit" class="action-button">Search</button>
    </form>
    <form v-if="definition.search" class="search-form" role="search" @submit.prevent="searchNow">
      <label>Search<input class="form-control" v-model="search" type="search" name="q" @input="debounce" /></label>
      <fieldset v-if="definition.endpoint === 'sercs' || definition.endpoint === 'casualties'" class="training-tag-picker">
        <legend>Tags</legend>
        <p v-if="query.tags">This link uses saved tag IDs. Select tags below to replace them.</p>
        <div class="training-tags">
          <label v-for="option in collection?.filters?.tags || selectedTags" :key="option">
            <input v-model="selectedTags" type="checkbox" :value="option" :disabled="selectedTags.length >= 30 && !selectedTags.includes(option)" />
            {{ option }}
          </label>
        </div>
      </fieldset>
      <template v-if="definition.endpoint === 'sercs'">
        <label>Year<select v-model="advanced.year" class="form-control" name="year"><option value="">All years</option><option v-for="year in collection?.filters?.years" :key="year" :value="String(year)">{{ year }}</option></select></label>
        <label>Location<select v-model="advanced.location" class="form-control" name="location"><option value="">All locations</option><option v-for="location in collection?.filters?.locations" :key="location" :value="location">{{ location }}</option></select></label>
        <label>Author<input v-model="advanced.author" class="form-control" name="author" /></label>
        <label>Minimum casualties<input v-model="advanced.cas_min" class="form-control" type="number" min="0" max="1000" name="cas_min" /></label>
        <label>Maximum casualties<input v-model="advanced.cas_max" class="form-control" type="number" min="0" max="1000" name="cas_max" /></label>
      </template>
      <label v-if="definition.endpoint === 'casualties'">Group<select v-model="advanced.group" class="form-control" name="group"><option value="">All groups</option><option v-for="group in collection?.filters?.groups" :key="group.id" :value="String(group.id)">{{ group.name }}</option></select></label>
      <button type="submit" class="action-button">Search</button>
      <RouterLink v-if="query.q || selectedTags.length || query.tags || advancedKeys.some(key => query[key])" :to="route.path">Clear filters</RouterLink>
    </form>
    <RequestError v-if="displayError" :error="displayError" :stale="!!data" :busy="loading" @retry="load" />
    <p v-if="error && collection">These are previously loaded results; they may not match your latest search.</p>
    <p v-if="collection?.stale" role="status">Showing previously published updates while the provider is unavailable.</p>
    <p v-if="loading && !data" role="status">Loading {{ definition.title.toLowerCase() }}…</p>
    <section v-if="archive" class="content-section">
      <h2>Championships {{ route.params.year }} archive</h2>
      <p>These details are copied from the published historical page. Entry forms, deadlines and prices are archival; do not use them as current event information.</p>
      <ContentSections :sections="archive.sections" />
      <nav id="entries" class="quick-links scroll-mt-24" aria-label="Archived event links"><SafeLink v-for="link in archive.links" :key="link.url" :to="link.url">{{ link.label }}</SafeLink></nav>
    </section>
    <template v-if="collection">
      <h2 v-if="definition.endpoint === 'championships'" id="previous" class="scroll-mt-24">Previous years</h2>
      <p v-if="!collection.data.length" role="status">No matching items are published here. Try another search or browse the related pages.</p>
      <PublicCards :entries="collection.data" />
      <nav v-if="collection.meta.last_page > 1" class="quick-links" aria-label="Result pages">
        <RouterLink v-if="collection.meta.current_page > 1" :to="{ path: route.path, query: { ...route.query, page: collection.meta.current_page - 1 } }">Previous</RouterLink>
        <span>Page {{ collection.meta.current_page }} of {{ collection.meta.last_page }}</span>
        <RouterLink v-if="collection.meta.current_page < collection.meta.last_page" :to="{ path: route.path, query: { ...route.query, page: collection.meta.current_page + 1 } }">Next</RouterLink>
      </nav>
    </template>
    <article v-if="document">
      <img v-if="document.image_url && publicImageUrl(document.image_url)" class="public-identity" :src="document.image_url" :alt="document.title" loading="lazy" @error="($event.target as HTMLImageElement).hidden = true" />
      <p v-if="document.summary" class="content-section">{{ document.summary }}</p>
      <p v-if="document.date"><time :datetime="document.date">{{ document.date }}</time></p>
      <p v-if="document.location && (definition.endpoint !== 'club' || !clubLocation(document))">{{ document.location }}</p>
      <ContentSections :sections="document.sections" />
      <PublicTable v-if="document.table" :table="document.table" />
      <PublicTable v-for="table in document.tables" :key="table.caption" :table="table" />
      <div v-if="document.images?.length" class="public-gallery">
        <figure v-for="image in document.images" :key="image.url"><img v-if="publicImageUrl(image.url)" :src="image.url" :alt="image.label" loading="lazy" /></figure>
      </div>
      <nav v-if="document.links?.length" :id="definition.endpoint === 'championship' ? 'entries' : undefined" class="quick-links scroll-mt-24" aria-label="Useful links"><SafeLink v-for="link in document.links" :key="link.url" :to="link.url">{{ link.label }}</SafeLink></nav>
      <section v-if="document.entries?.length" class="content-section">
        <template v-if="isCurrentCommittee">
          <h2 class="header">Meet your Committee</h2>
          <p><em>(Click on a committee member to view their profile and find out more about their role within BULSCA.)</em></p>
        </template>
        <h2 v-else-if="definition.endpoint !== 'committee'">Explore more</h2>
        <PublicCards :entries="document.entries" />
      </section>
      <section v-if="isCurrentCommittee" class="content-section reading-copy">
        <h2 class="header">About the Committee</h2>
        <p>The BULSCA committee is made up entirely of volunteers, either current students or graduates from higher education institutions</p>
        <RouterLink to="/get-involved/previous-committees" class="action-button">Previous Committees</RouterLink>
      </section>
      <DocumentAccess v-if="document.downloadable && definition.endpoint === 'resource'" :id="String(document.id)" />
      <ClubMap v-if="definition.endpoint === 'club' && clubLocation(document)" :clubs="[document]" :selected="document" />
    </article>
    <section v-if="definition.endpoint === 'resource-pages'" class="content-section">
      <h2>Forms</h2>
      <SafeLink v-for="form in pages.forms?.links" :key="form.url" :to="form.url">{{ form.label }}</SafeLink>
    </section>
    <p v-if="definition.endpoint === 'sercs'" class="content-section">
      BULSCA has obtained permission to distribute all the above SERC packs. Please
      <RouterLink to="/contact-form?department=development">contact the Development Officer</RouterLink>
      to have your pack added/removed.
    </p>
  </PageLayout>
</template>

<style scoped>
.training-tag-picker { min-width: 0; max-width: 100%; }
.training-tags { max-height: 10rem; overflow-y: auto; display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; }
.training-tags label { display: flex; align-items: center; gap: 0.3rem; }
</style>
