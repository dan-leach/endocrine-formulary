<script setup>
import { listCategories } from '@/services/formularyService.js'
import { useAsync } from '@/composables/useAsync.js'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import LoadingState from '@/components/LoadingState.vue'

const { data: categories, loading } = useAsync(listCategories)
</script>

<template>
  <BreadcrumbNav :items="[{ text: 'Browse by category' }]" />
  <div class="nhsuk-width-container">
    <main id="maincontent" class="nhsuk-main-wrapper" role="main">
      <h1>Browse by category</h1>
      <LoadingState v-if="loading" />
      <ul v-else class="nhsuk-grid-row" style="list-style: none; padding: 0">
        <li v-for="c in categories" :key="c.id" class="nhsuk-grid-column-one-half">
          <div class="nhsuk-card nhsuk-card--clickable">
            <div class="nhsuk-card__content">
              <h2 class="nhsuk-card__heading nhsuk-heading-m">
                <RouterLink class="nhsuk-card__link" :to="`/categories/${c.id}`">{{ c.name }}</RouterLink>
              </h2>
              <p class="nhsuk-card__description">{{ c.description }}</p>
            </div>
          </div>
        </li>
      </ul>
    </main>
  </div>
</template>
