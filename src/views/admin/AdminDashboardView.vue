<script setup>
import { listMonographs } from '@/services/formularyService.js'
import { useAsync } from '@/composables/useAsync.js'
import { useAuth } from '@/composables/useAuth.js'
import { formatDate } from '@/utils.js'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import StatusTag from '@/components/StatusTag.vue'
import LoadingState from '@/components/LoadingState.vue'

const { user } = useAuth()
const { data: entries, loading } = useAsync(listMonographs)
</script>

<template>
  <BreadcrumbNav :items="[{ text: 'Content management' }]" />
  <div class="nhsuk-width-container">
    <main id="maincontent" class="nhsuk-main-wrapper" role="main">
      <span class="nhsuk-caption-xl">Signed in as <span style="text-transform: capitalize">{{ user.name }}</span> ({{ user.role }})</span>
      <h1>Content management</h1>

      <div class="nhsuk-warning-callout">
        <h2 class="nhsuk-warning-callout__label">Placeholder</h2>
        <div class="nhsuk-warning-callout__content">
          <p>This is a mock-up of the CMS area. Changes cannot be saved yet. In future, monographs will be edited here, saved through the API and approved before they are published.</p>
        </div>
      </div>

      <div class="nhsuk-button-group">
        <button class="nhsuk-button" type="button" disabled>Create a new monograph</button>
        <button class="nhsuk-button nhsuk-button--secondary" type="button" disabled>Review queue (0)</button>
      </div>

      <LoadingState v-if="loading" />
      <div v-else class="nhsuk-table-container">
        <table class="nhsuk-table">
          <caption>All monographs</caption>
          <thead>
            <tr>
              <th scope="col">Medicine</th>
              <th scope="col">Status</th>
              <th scope="col">Last reviewed</th>
              <th scope="col"><span class="nhsuk-u-visually-hidden">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="e in entries" :key="e.id">
              <td><RouterLink :to="`/medicines/${e.id}`">{{ e.name }}</RouterLink></td>
              <td><StatusTag :status="e.status" /></td>
              <td>{{ e.lastReviewed ? formatDate(e.lastReviewed) : '—' }}</td>
              <td><RouterLink :to="`/admin/medicines/${e.id}`">Edit<span class="nhsuk-u-visually-hidden"> {{ e.name }}</span></RouterLink></td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>
</template>
