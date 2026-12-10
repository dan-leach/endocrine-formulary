<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { searchMonographs } from '@/services/formularyService.js'
import { useAsync } from '@/composables/useAsync.js'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import StatusTag from '@/components/StatusTag.vue'
import LoadingState from '@/components/LoadingState.vue'

const route = useRoute()
const router = useRouter()
const query = ref(route.query.q || '')
watch(() => route.query.q, (q) => (query.value = q || ''))

const { data: results, loading } = useAsync(() => searchMonographs(String(route.query.q || '')))

function submit() {
  router.push({ name: 'search', query: { q: query.value.trim() } })
}
</script>

<template>
  <BreadcrumbNav :items="[{ text: 'Search' }]" />
  <div class="nhsuk-width-container">
    <main id="maincontent" class="nhsuk-main-wrapper" role="main">
      <h1>Search results</h1>
      <form class="nhsuk-form-group" role="search" @submit.prevent="submit">
        <label class="nhsuk-label" for="search-page">Search the formulary</label>
        <div style="display: flex; gap: 12px; flex-wrap: wrap">
          <input id="search-page" v-model="query" class="nhsuk-input nhsuk-input--width-20" type="search" />
          <button class="nhsuk-button nhsuk-u-margin-bottom-0" type="submit">Search</button>
        </div>
      </form>

      <LoadingState v-if="loading" />
      <template v-else-if="route.query.q">
        <p class="nhsuk-u-secondary-text-color" role="status">
          {{ results.length }} {{ results.length === 1 ? 'result' : 'results' }} for "{{ route.query.q }}"
        </p>
        <ul class="nhsuk-list">
          <li v-for="r in results" :key="r.id" class="nhsuk-panel" style="margin-bottom: 16px">
            <h2 class="nhsuk-heading-m nhsuk-u-margin-bottom-2">
              <RouterLink :to="`/medicines/${r.id}`">{{ r.name }}</RouterLink>
            </h2>
            <p class="nhsuk-u-margin-bottom-2">{{ r.summary }}</p>
            <StatusTag :status="r.status" />
          </li>
        </ul>
        <div v-if="!results.length" class="nhsuk-inset-text">
          <p>Check the spelling or try a different term, such as a brand name or condition.</p>
          <p><RouterLink to="/medicines">Browse all medicines A to Z</RouterLink></p>
        </div>
      </template>
    </main>
  </div>
</template>
