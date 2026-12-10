<script setup>
import { ref, watch } from 'vue'
import { getMonograph } from '@/services/formularyService.js'
import { useAsync } from '@/composables/useAsync.js'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import LoadingState from '@/components/LoadingState.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const props = defineProps({ id: { type: String, required: true } })
const { data: drug, loading } = useAsync(() => getMonograph(props.id))

// Local working copy; edits are discarded because there is no API to save to yet.
const form = ref(null)
watch(drug, (d) => {
  if (!d) return
  form.value = {
    name: d.name,
    drugClass: d.drugClass || '',
    summary: d.summary || '',
    keyPoints: (d.keyPoints || []).join('\n'),
    highAlertTitle: d.highAlert?.title || '',
    highAlertBody: d.highAlert?.body || '',
    nextReview: d.nextReview || ''
  }
})

const saved = ref(false)
function save() {
  saved.value = true
}
</script>

<template>
  <LoadingState v-if="loading" class="nhsuk-width-container nhsuk-main-wrapper" />
  <NotFoundView v-else-if="!drug" />
  <template v-else-if="form">
    <BreadcrumbNav :items="[{ text: 'Content management', to: '/admin' }, { text: `Edit ${drug.name}` }]" />
    <div class="nhsuk-width-container">
      <main id="maincontent" class="nhsuk-main-wrapper" role="main">
        <div class="nhsuk-grid-row">
          <div class="nhsuk-grid-column-two-thirds">
            <span class="nhsuk-caption-xl">Edit monograph</span>
            <h1>{{ drug.name }}</h1>

            <div v-if="saved" class="nhsuk-inset-text" role="status">
              <p><strong>Not saved.</strong> Saving will send changes to the content API for approval. This is not connected yet.</p>
            </div>

            <form @submit.prevent="save">
              <div class="nhsuk-form-group">
                <label class="nhsuk-label nhsuk-label--s" for="f-name">Medicine name</label>
                <input id="f-name" v-model="form.name" class="nhsuk-input nhsuk-input--width-20" />
              </div>
              <div class="nhsuk-form-group">
                <label class="nhsuk-label nhsuk-label--s" for="f-class">Drug class</label>
                <input id="f-class" v-model="form.drugClass" class="nhsuk-input" />
              </div>
              <div class="nhsuk-form-group">
                <label class="nhsuk-label nhsuk-label--s" for="f-summary">Summary</label>
                <textarea id="f-summary" v-model="form.summary" class="nhsuk-textarea" rows="3"></textarea>
              </div>
              <div class="nhsuk-form-group">
                <label class="nhsuk-label nhsuk-label--s" for="f-key">Key points</label>
                <span class="nhsuk-hint">One point per line</span>
                <textarea id="f-key" v-model="form.keyPoints" class="nhsuk-textarea" rows="5"></textarea>
              </div>
              <fieldset class="nhsuk-form-group pef-fieldset">
                <legend class="nhsuk-label nhsuk-label--s">High alert warning</legend>
                <label class="nhsuk-label" for="f-alert-title">Title</label>
                <input id="f-alert-title" v-model="form.highAlertTitle" class="nhsuk-input nhsuk-u-margin-bottom-2" />
                <label class="nhsuk-label" for="f-alert-body">Message</label>
                <textarea id="f-alert-body" v-model="form.highAlertBody" class="nhsuk-textarea" rows="3"></textarea>
              </fieldset>
              <div class="nhsuk-form-group">
                <label class="nhsuk-label nhsuk-label--s" for="f-review">Next review date</label>
                <input id="f-review" v-model="form.nextReview" class="nhsuk-input nhsuk-input--width-10" type="date" />
              </div>

              <div class="nhsuk-inset-text">
                <p>Dosing tables, monitoring and other structured sections will have their own editors in the full CMS.</p>
              </div>

              <div class="nhsuk-button-group">
                <button class="nhsuk-button" type="submit">Submit for approval</button>
                <RouterLink class="nhsuk-button nhsuk-button--secondary" :to="`/medicines/${drug.id}`">Preview</RouterLink>
                <RouterLink to="/admin">Cancel</RouterLink>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  </template>
</template>

<style scoped>
.pef-fieldset {
  border: 0;
  padding: 0;
  margin-left: 0;
  margin-right: 0;
}
</style>
