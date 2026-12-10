<script setup>
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
</script>

<template>
  <a class="nhsuk-skip-link" href="#maincontent">Skip to main content</a>
  <AppHeader />
  <div class="nhsuk-phase-banner">
    <div class="nhsuk-width-container">
      <p>
        <strong class="nhsuk-tag nhsuk-tag--purple">Prototype</strong>
        &nbsp;Demonstration content only. It is not clinically validated and must not be used for patient care.
      </p>
    </div>
  </div>
  <RouterView v-slot="{ Component, route }">
    <component :is="Component" :key="route.path" />
  </RouterView>
  <AppFooter />
</template>
