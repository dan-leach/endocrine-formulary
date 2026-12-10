<script setup>
import { computed } from 'vue'
import { listMonographs } from '@/services/formularyService.js'
import { useAsync } from '@/composables/useAsync.js'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import StatusTag from '@/components/StatusTag.vue'
import LoadingState from '@/components/LoadingState.vue'

const { data: entries, loading } = useAsync(listMonographs)
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

const grouped = computed(() => {
  const g = {}
  for (const e of entries.value || []) (g[e.name[0].toUpperCase()] ||= []).push(e)
  return g
})
</script>

<template>
  <BreadcrumbNav :items="[{ text: 'Medicines A to Z' }]" />
  <div class="nhsuk-width-container">
    <main id="maincontent" class="nhsuk-main-wrapper" role="main">
      <h1>Medicines A to Z</h1>
      <LoadingState v-if="loading" />
      <template v-else>
        <nav aria-label="A to Z navigation">
          <ol class="pef-az">
            <li v-for="l in letters" :key="l">
              <a v-if="grouped[l]" :href="`#letter-${l}`">{{ l }}</a>
              <span v-else class="pef-az__empty">{{ l }}</span>
            </li>
          </ol>
        </nav>

        <section v-for="(items, letter) in grouped" :id="`letter-${letter}`" :key="letter" class="pef-letter">
          <h2 class="pef-letter__heading">{{ letter }}</h2>
          <ul class="nhsuk-list">
            <li v-for="e in items" :key="e.id" class="pef-entry">
              <div>
                <RouterLink :to="`/medicines/${e.id}`" class="pef-entry__name">{{ e.name }}</RouterLink>
                <p class="nhsuk-body-s nhsuk-u-secondary-text-color nhsuk-u-margin-bottom-0">{{ e.summary }}</p>
              </div>
              <StatusTag :status="e.status" />
            </li>
          </ul>
        </section>
      </template>
    </main>
  </div>
</template>

<style scoped>
.pef-az {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  list-style: none;
  padding: 0;
  margin: 0 0 40px;
}
.pef-az a,
.pef-az__empty {
  display: inline-flex;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  background: var(--nhs-white);
  border: 1px solid var(--border);
}
.pef-az__empty {
  color: var(--nhs-grey-3);
  font-weight: 400;
}
.pef-letter {
  border-top: 1px solid var(--border);
  padding-top: 16px;
  scroll-margin-top: 16px;
}
.pef-letter__heading {
  margin-bottom: 16px;
}
.pef-entry {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 20px;
}
.pef-entry__name {
  font-weight: 600;
  font-size: 1.1875rem;
}
</style>
