<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { listCategories, recentlyUpdated } from '@/services/formularyService.js'
import { useAsync } from '@/composables/useAsync.js'
import { formatDate } from '@/utils.js'
import LoadingState from '@/components/LoadingState.vue'

const router = useRouter()
const query = ref('')
const { data: categories, loading } = useAsync(listCategories)
const { data: recent } = useAsync(() => recentlyUpdated(3))

function search() {
  if (query.value.trim()) router.push({ name: 'search', query: { q: query.value.trim() } })
}
</script>

<template>
  <div class="pef-hero">
    <div class="nhsuk-width-container">
      <div class="nhsuk-grid-row">
        <div class="nhsuk-grid-column-two-thirds">
          <h1 class="pef-hero__heading">Paediatric Endocrine Formulary</h1>
          <p class="pef-hero__text">
            Dosing, administration and monitoring guidance for medicines used in children and young people with endocrine conditions.
          </p>
          <form class="pef-hero__search" role="search" @submit.prevent="search">
            <label class="nhsuk-label pef-hero__label" for="home-search">Search by medicine name, brand or condition</label>
            <div class="pef-hero__search-row">
              <input id="home-search" v-model="query" class="nhsuk-input" type="search" placeholder="For example, growth hormone" />
              <button class="nhsuk-button nhsuk-button--reverse" type="submit">Search</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>

  <div class="nhsuk-width-container">
    <main id="maincontent" class="nhsuk-main-wrapper" role="main">
      <h2>Browse by category</h2>
      <LoadingState v-if="loading" />
      <ul v-else class="nhsuk-grid-row pef-card-grid">
        <li v-for="c in categories" :key="c.id" class="nhsuk-grid-column-one-third">
          <div class="nhsuk-card nhsuk-card--clickable">
            <div class="nhsuk-card__content">
              <h3 class="nhsuk-card__heading nhsuk-heading-m">
                <RouterLink class="nhsuk-card__link" :to="`/categories/${c.id}`">{{ c.name }}</RouterLink>
              </h3>
              <p class="nhsuk-card__description nhsuk-body-s">{{ c.description }}</p>
              <p class="nhsuk-body-s nhsuk-u-secondary-text-color nhsuk-u-margin-bottom-0">
                {{ c.count }} published {{ c.count === 1 ? 'monograph' : 'monographs' }}
              </p>
            </div>
          </div>
        </li>
      </ul>

      <div class="nhsuk-grid-row">
        <div class="nhsuk-grid-column-two-thirds">
          <h2>Recently reviewed</h2>
          <ul class="nhsuk-list">
            <li v-for="m in recent" :key="m.id" class="pef-recent">
              <RouterLink :to="`/medicines/${m.id}`"><strong>{{ m.name }}</strong></RouterLink>
              <span class="nhsuk-u-secondary-text-color"> — {{ m.commonName }}</span>
              <div class="nhsuk-body-s nhsuk-u-secondary-text-color">Reviewed {{ formatDate(m.lastReviewed) }}</div>
            </li>
          </ul>
        </div>
        <div class="nhsuk-grid-column-one-third">
          <div class="nhsuk-warning-callout">
            <h2 class="nhsuk-warning-callout__label">Important</h2>
            <div class="nhsuk-warning-callout__content">
              <p>Most medicines in this formulary should be started only on the advice of a paediatric endocrinologist.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.pef-hero {
  background: var(--nhs-blue);
  color: var(--nhs-white);
  padding: 40px 0 16px;
}
.pef-hero__heading,
.pef-hero__label {
  color: var(--nhs-white);
}
.pef-hero__heading {
  margin-bottom: 16px;
}
.pef-hero__text {
  font-size: 1.25rem;
  margin-bottom: 32px;
}
.pef-hero__search-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.pef-hero__search-row .nhsuk-input {
  flex: 1;
  min-width: 220px;
  height: 52px;
  border-color: var(--nhs-white);
}
.pef-hero__search-row .nhsuk-button {
  margin-bottom: 24px;
}
.pef-card-grid {
  list-style: none;
  padding: 0;
}
.pef-recent {
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 12px;
}
</style>
