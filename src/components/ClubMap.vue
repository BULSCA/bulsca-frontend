<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { PublicEntry } from '@/api/public/types'
import { clubLocation } from '@/utils/clubLocations'
import logo from '@/assets/blogo.png'
import Feature from 'ol/Feature.js'
import Map from 'ol/Map.js'
import View from 'ol/View.js'
import Point from 'ol/geom/Point.js'
import TileLayer from 'ol/layer/Tile.js'
import VectorLayer from 'ol/layer/Vector.js'
import { fromLonLat } from 'ol/proj.js'
import OSM from 'ol/source/OSM.js'
import VectorSource from 'ol/source/Vector.js'
import Icon from 'ol/style/Icon.js'
import Style from 'ol/style/Style.js'
import 'ol/ol.css'

const props = defineProps<{ clubs: PublicEntry[]; selected?: PublicEntry }>()
const target = ref<HTMLDivElement>()
const markers = new VectorSource<Feature<Point>>()
let map: Map | undefined

function drawMarkers() {
  markers.clear()
  for (const club of props.clubs) {
    const location = clubLocation(club)
    if (location) markers.addFeature(new Feature(new Point(fromLonLat(location))))
  }
}

function centre() {
  const location = props.selected ? clubLocation(props.selected) : null
  const view = map?.getView()
  view?.setCenter(fromLonLat(location || [-3.306, 54]))
  view?.setZoom(location ? 12.5 : 5.5)
}

onMounted(() => {
  if (!target.value || typeof ResizeObserver === 'undefined') return
  map = new Map({
    target: target.value,
    layers: [
      new TileLayer({ source: new OSM() }),
      new VectorLayer({
        source: markers,
        style: new Style({ image: new Icon({ src: logo, width: 24, height: 24 }) }),
      }),
    ],
    view: new View({ maxZoom: 18 }),
  })
  drawMarkers()
  centre()
})
watch(() => props.clubs, drawMarkers)
watch(() => props.selected, centre)
onBeforeUnmount(() => map?.dispose())
</script>

<template>
  <div ref="target" class="club-map" role="region" aria-label="Club locations map" tabindex="0" />
</template>

<style scoped>
.club-map {
  width: 100%;
  min-width: 0;
  height: clamp(18rem, 50vh, 31rem);
  background: #e7edf1;
}
</style>
