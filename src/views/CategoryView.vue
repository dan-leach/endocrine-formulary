<script setup>
import { getCategory } from '@/services/formularyService.js'
import { useAsync } from '@/composables/useAsync.js'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import StatusTag from '@/components/StatusTag.vue'
import LoadingState from '@/components/LoadingState.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const props = defineProps({ id: { type: String, required: true } })
const { data: category, loading } = useAsync(() => getCategory(props.id))
</script>

<template>
  <LoadingState v-if="loading" class="nhsuk-width-container nhsuk-main-wrapper" />
  <NotFoundView v-else-if="!category" />
  <template v-else>
    <BreadcrumbNav :items="[{ text: 'Categories', to: '/categories' }, { text: category.name }]" />
    <div class="nhsuk-width-container">
      <main id="maincontent" class="nhsuk-main-wrapper" role="main">
        <h1 class="nhsuk-u-margin-bottom-2">{{ category.name }}</h1>
        <p class="nhsuk-lede-text">{{ category.description }}</p>
        <p v-if="!category.entries.length" class="nhsuk-inset-text">There are no monographs in this category yet.</p>
        <ul class="nhsuk-list">
          <li v-for="e in category.entries" :key="e.id" class="nhsuk-panel" style="margin-bottom: 16px">
            <h2 class="nhsuk-heading-m nhsuk-u-margin-bottom-2">
              <RouterLink :to="`/medicines/${e.id}`">{{ e.name }}</RouterLink>
            </h2>
            <p class="nhsuk-u-margin-bottom-2">{{ e.summary }}</p>
            <StatusTag :status="e.status" />
          </li>
        </ul>
      </main>
    </div>
  </template>
</template>
