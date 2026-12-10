<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth.js'
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'

const route = useRoute()
const router = useRouter()
const { login } = useAuth()

const email = ref('')
const password = ref('')
const error = ref('')
const submitting = ref(false)

async function submit() {
  error.value = ''
  submitting.value = true
  try {
    await login(email.value, password.value)
    router.push(route.query.redirect || '/admin')
  } catch (e) {
    error.value = e.message
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <BreadcrumbNav :items="[{ text: 'Editor sign in' }]" />
  <div class="nhsuk-width-container">
    <main id="maincontent" class="nhsuk-main-wrapper" role="main">
      <div class="nhsuk-grid-row">
        <div class="nhsuk-grid-column-two-thirds">
          <h1>Sign in to manage content</h1>
          <p>Only approved formulary editors and reviewers can sign in.</p>

          <div class="nhsuk-warning-callout">
            <h2 class="nhsuk-warning-callout__label">Placeholder</h2>
            <div class="nhsuk-warning-callout__content">
              <p>Sign-in has not been built yet. For this demonstration, enter any email address and password.</p>
            </div>
          </div>

          <form novalidate @submit.prevent="submit">
            <div class="nhsuk-form-group" :class="{ 'nhsuk-form-group--error': error }">
              <span v-if="error" class="nhsuk-error-message" role="alert">
                <span class="nhsuk-u-visually-hidden">Error:</span> {{ error }}
              </span>
              <label class="nhsuk-label" for="email">Email address</label>
              <input id="email" v-model="email" class="nhsuk-input nhsuk-input--width-20" type="email" autocomplete="username" spellcheck="false" />
            </div>
            <div class="nhsuk-form-group">
              <label class="nhsuk-label" for="password">Password</label>
              <input id="password" v-model="password" class="nhsuk-input nhsuk-input--width-20" type="password" autocomplete="current-password" />
            </div>
            <div class="nhsuk-button-group">
              <button class="nhsuk-button" type="submit" :disabled="submitting">
                {{ submitting ? 'Signing in…' : 'Sign in' }}
              </button>
              <button class="nhsuk-button nhsuk-button--secondary" type="button" disabled title="Not yet available">
                Sign in with organisation account
              </button>
            </div>
          </form>

          <details class="nhsuk-details">
            <summary class="nhsuk-details__summary">I do not have an editor account</summary>
            <div class="nhsuk-details__text">
              <p>Contact the paediatric endocrine pharmacy team to request editor access.</p>
            </div>
          </details>
        </div>
      </div>
    </main>
  </div>
</template>
