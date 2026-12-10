<script setup>
import { computed } from 'vue'
import { getMonograph, getCategory } from '@/services/formularyService.js'
import { useAsync } from '@/composables/useAsync.js'
import { useAuth } from '@/composables/useAuth.js'
import { formatDate } from '@/utils.js'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
import StatusTag from '@/components/StatusTag.vue'
import LoadingState from '@/components/LoadingState.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const props = defineProps({ id: { type: String, required: true } })
const { isAuthenticated } = useAuth()

const { data: drug, loading } = useAsync(async () => {
  const m = await getMonograph(props.id)
  if (m) {
    const cat = await getCategory(m.category)
    m.categoryName = cat?.name
  }
  return m
})

const sections = [
  { id: 'dosing', title: 'Indications and dose' },
  { id: 'presentations', title: 'Preparations' },
  { id: 'administration', title: 'Administration' },
  { id: 'monitoring', title: 'Monitoring' },
  { id: 'contraindications', title: 'Contraindications and cautions' },
  { id: 'side-effects', title: 'Side effects' },
  { id: 'interactions', title: 'Interactions' },
  { id: 'counselling', title: 'Patient and carer advice' },
  { id: 'references', title: 'References' }
]

const isDraft = computed(() => drug.value?.status === 'draft')
</script>

<template>
  <LoadingState v-if="loading" class="nhsuk-width-container nhsuk-main-wrapper" />
  <NotFoundView v-else-if="!drug" />

  <template v-else>
    <BreadcrumbNav
      :items="[
        { text: drug.categoryName || 'Medicines', to: `/categories/${drug.category}` },
        { text: drug.name }
      ]"
    />

    <div class="nhsuk-width-container">
      <main id="maincontent" class="nhsuk-main-wrapper" role="main">
        <!-- Draft placeholder -->
        <div v-if="isDraft" class="nhsuk-grid-row">
          <div class="nhsuk-grid-column-two-thirds">
            <h1>{{ drug.name }}</h1>
            <StatusTag :status="drug.status" />
            <p class="nhsuk-lede-text nhsuk-u-margin-top-4">{{ drug.summary }}</p>
            <div class="nhsuk-inset-text">
              <p>This monograph is being written and is not yet available. Check your local formulary or the BNF for Children in the meantime.</p>
            </div>
            <RouterLink to="/medicines" class="nhsuk-back-link">Back to medicines A to Z</RouterLink>
          </div>
        </div>

        <!-- Full monograph -->
        <template v-else>
          <div class="nhsuk-grid-row">
            <div class="nhsuk-grid-column-two-thirds">
              <span class="nhsuk-caption-xl">{{ drug.drugClass }}</span>
              <h1 class="nhsuk-u-margin-bottom-2">{{ drug.name }}</h1>
              <p class="nhsuk-u-secondary-text-color">{{ drug.commonName }}</p>
              <div class="nhsuk-tag-list">
                <StatusTag :status="drug.status" />
                <span class="nhsuk-tag">{{ drug.categoryName }}</span>
                <span class="nhsuk-tag nhsuk-tag--grey">Version {{ drug.version }}</span>
              </div>
              <p class="nhsuk-lede-text">{{ drug.summary }}</p>
            </div>
            <div class="nhsuk-grid-column-one-third">
              <div v-if="isAuthenticated" class="nhsuk-panel pef-editor-panel">
                <h2 class="nhsuk-heading-s">Editor tools</h2>
                <RouterLink :to="`/admin/medicines/${drug.id}`" class="nhsuk-button nhsuk-button--secondary nhsuk-button--small">
                  Edit this monograph
                </RouterLink>
              </div>
            </div>
          </div>

          <div class="nhsuk-grid-row">
            <div class="nhsuk-grid-column-two-thirds">
              <!-- High alert -->
              <div v-if="drug.highAlert" class="nhsuk-care-card" role="note">
                <div class="nhsuk-care-card__heading-container">
                  <h2 class="nhsuk-care-card__heading">
                    <span class="nhsuk-u-visually-hidden">Important: </span>{{ drug.highAlert.title }}
                  </h2>
                </div>
                <div class="nhsuk-care-card__content">
                  <p>{{ drug.highAlert.body }}</p>
                </div>
              </div>

              <!-- Key points -->
              <div class="nhsuk-card nhsuk-card--feature">
                <div class="nhsuk-card__content nhsuk-card__content--feature">
                  <h2 class="nhsuk-card__heading nhsuk-card__heading--feature">Key points</h2>
                  <ul class="nhsuk-list nhsuk-list--bullet nhsuk-u-margin-bottom-0">
                    <li v-for="p in drug.keyPoints" :key="p">{{ p }}</li>
                  </ul>
                </div>
              </div>

              <dl class="nhsuk-summary-list">
                <div class="nhsuk-summary-list__row">
                  <dt class="nhsuk-summary-list__key">Licensing</dt>
                  <dd class="nhsuk-summary-list__value">{{ drug.licensing }}</dd>
                </div>
                <div class="nhsuk-summary-list__row">
                  <dt class="nhsuk-summary-list__key">Also known as</dt>
                  <dd class="nhsuk-summary-list__value">{{ drug.synonyms.join(', ') }}</dd>
                </div>
              </dl>
            </div>

            <div class="nhsuk-grid-column-one-third">
              <nav class="nhsuk-contents-list pef-sticky" aria-label="Pages in this monograph">
                <h2 class="nhsuk-heading-s">Contents</h2>
                <ol class="nhsuk-contents-list__list">
                  <li v-for="s in sections" :key="s.id" class="nhsuk-contents-list__item">
                    <a :href="`#${s.id}`">{{ s.title }}</a>
                  </li>
                </ol>
              </nav>
            </div>
          </div>

          <div class="nhsuk-grid-row">
            <div class="nhsuk-grid-column-full">
              <!-- Dosing -->
              <section id="dosing" class="pef-section">
                <h2>Indications and dose</h2>

                <div v-for="ind in drug.indications" :key="ind.title" class="nhsuk-table-container">
                  <table class="nhsuk-table">
                    <caption>{{ ind.title }}</caption>
                    <thead>
                      <tr>
                        <th scope="col">Route</th>
                        <th scope="col">Patient group</th>
                        <th scope="col">Dose</th>
                        <th scope="col">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="(d, i) in ind.doses" :key="i">
                        <td>{{ d.route }}</td>
                        <td>{{ d.population }}</td>
                        <td>
                          <strong>{{ d.dose }}</strong>
                          <div class="nhsuk-body-s nhsuk-u-secondary-text-color">{{ d.frequency }}</div>
                        </td>
                        <td>{{ d.notes || '—' }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            <div class="nhsuk-grid-column-two-thirds">
              <section id="presentations" class="pef-section">
                <h2>Preparations</h2>
                <div class="nhsuk-table-container">
                  <table class="nhsuk-table">
                    <thead>
                      <tr>
                        <th scope="col">Brand</th>
                        <th scope="col">Form</th>
                        <th scope="col">Strengths</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="p in drug.presentations" :key="p.brand + p.form">
                        <td>{{ p.brand }}</td>
                        <td>{{ p.form }}</td>
                        <td>{{ p.strengths.join(', ') }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="administration" class="pef-section">
                <h2>Administration</h2>
                <ul class="nhsuk-list nhsuk-list--bullet">
                  <li v-for="a in drug.administration" :key="a">{{ a }}</li>
                </ul>
              </section>

              <section id="monitoring" class="pef-section">
                <h2>Monitoring</h2>
                <div class="nhsuk-table-container">
                  <table class="nhsuk-table">
                    <thead>
                      <tr>
                        <th scope="col">What to check</th>
                        <th scope="col">How often</th>
                        <th scope="col">Comment</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="m in drug.monitoring" :key="m.parameter">
                        <td><strong>{{ m.parameter }}</strong></td>
                        <td>{{ m.frequency }}</td>
                        <td>{{ m.comment || '—' }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="contraindications" class="pef-section">
                <h2>Contraindications and cautions</h2>
                <h3 class="nhsuk-heading-s">Contraindications</h3>
                <ul class="nhsuk-list nhsuk-list--bullet">
                  <li v-for="c in drug.contraindications" :key="c">{{ c }}</li>
                </ul>
                <h3 class="nhsuk-heading-s">Cautions</h3>
                <ul class="nhsuk-list nhsuk-list--bullet">
                  <li v-for="c in drug.cautions" :key="c">{{ c }}</li>
                </ul>
              </section>

              <section id="side-effects" class="pef-section">
                <h2>Side effects</h2>
                <dl class="nhsuk-summary-list">
                  <div v-for="(list, freq) in drug.sideEffects" :key="freq" class="nhsuk-summary-list__row">
                    <dt class="nhsuk-summary-list__key" style="text-transform: capitalize">{{ freq }}</dt>
                    <dd class="nhsuk-summary-list__value">{{ list.join(', ') }}</dd>
                  </div>
                </dl>
              </section>

              <section id="interactions" class="pef-section">
                <h2>Interactions</h2>
                <dl class="nhsuk-summary-list">
                  <div v-for="i in drug.interactions" :key="i.drug" class="nhsuk-summary-list__row">
                    <dt class="nhsuk-summary-list__key">{{ i.drug }}</dt>
                    <dd class="nhsuk-summary-list__value">{{ i.effect }}</dd>
                  </div>
                </dl>
              </section>

              <section id="counselling" class="pef-section">
                <h2>Patient and carer advice</h2>
                <div class="nhsuk-inset-text">
                  <ul class="nhsuk-list nhsuk-list--bullet">
                    <li v-for="c in drug.counselling" :key="c">{{ c }}</li>
                  </ul>
                </div>
              </section>

              <section id="references" class="pef-section">
                <h2>References</h2>
                <ol class="nhsuk-list nhsuk-list--number nhsuk-body-s">
                  <li v-for="r in drug.references" :key="r">{{ r }}</li>
                </ol>
              </section>

              <div class="nhsuk-review-date">
                <p class="nhsuk-body-s nhsuk-u-margin-bottom-0">
                  Page last reviewed: {{ formatDate(drug.lastReviewed) }}<br />
                  Next review due: {{ formatDate(drug.nextReview) }}<br />
                  Author: {{ drug.author }}
                </p>
              </div>
            </div>
          </div>
        </template>
      </main>
    </div>
  </template>
</template>

<style scoped>
.pef-section {
  padding-top: 16px;
  scroll-margin-top: 16px;
}
.pef-editor-panel {
  border-left: 8px solid var(--nhs-blue);
}
@media (min-width: 48.0625em) {
  .pef-sticky {
    position: sticky;
    top: 16px;
  }
}
</style>
