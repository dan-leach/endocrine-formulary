<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth.js'

const router = useRouter()
const { user, isAuthenticated, logout } = useAuth()
const query = ref('')

function submitSearch() {
  if (!query.value.trim()) return
  router.push({ name: 'search', query: { q: query.value.trim() } })
  query.value = ''
}

function signOut() {
  logout()
  router.push({ name: 'home' })
}
</script>

<template>
  <header class="nhsuk-header" role="banner">
    <div class="nhsuk-width-container nhsuk-header__container">
      <RouterLink class="nhsuk-header__service" to="/" aria-label="Paediatric Endocrine Formulary homepage">
        <!-- Placeholder mark: swap for the organisation's approved logo -->
        <span class="nhsuk-header__logo" aria-hidden="true">PEF</span>
        <span class="nhsuk-header__service-name">Paediatric Endocrine<br />Formulary</span>
      </RouterLink>

      <div class="nhsuk-header__right">
        <form class="nhsuk-header__search" role="search" @submit.prevent="submitSearch">
          <label class="nhsuk-u-visually-hidden" for="header-search">Search the formulary</label>
          <input id="header-search" v-model="query" type="search" placeholder="Search medicines" autocomplete="off" />
          <button type="submit">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path fill="currentColor" d="M19.71 18.29l-4.11-4.1a7 7 0 1 0-1.41 1.41l4.1 4.11a1 1 0 0 0 1.42 0 1 1 0 0 0 0-1.42zM5 10a5 5 0 1 1 5 5 5 5 0 0 1-5-5z" />
            </svg>
            <span class="nhsuk-u-visually-hidden">Search</span>
          </button>
        </form>

        <div class="nhsuk-header__account">
          <template v-if="isAuthenticated">
            <RouterLink to="/admin">Manage content</RouterLink>
            <span class="pef-account-name">{{ user.name }}</span>
            <button type="button" @click="signOut">Sign out</button>
          </template>
          <RouterLink v-else to="/login">Editor sign in</RouterLink>
        </div>
      </div>
    </div>

    <nav class="nhsuk-navigation" aria-label="Primary navigation">
      <div class="nhsuk-width-container">
        <ul class="nhsuk-navigation__list">
          <li class="nhsuk-navigation__item"><RouterLink class="nhsuk-navigation__link" to="/medicines">Medicines A to Z</RouterLink></li>
          <li class="nhsuk-navigation__item"><RouterLink class="nhsuk-navigation__link" to="/categories">Browse by category</RouterLink></li>
          <li class="nhsuk-navigation__item"><RouterLink class="nhsuk-navigation__link" to="/about">About</RouterLink></li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.pef-account-name {
  text-transform: capitalize;
  opacity: 0.9;
}
@media (max-width: 40em) {
  .nhsuk-header__search input { width: 100%; }
  .nhsuk-header__search { flex: 1; }
  .nhsuk-header__right { width: 100%; }
}
</style>
