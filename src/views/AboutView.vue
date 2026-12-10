<script setup>
import BreadcrumbNav from '@/components/BreadcrumbNav.vue'
</script>

<template>
  <BreadcrumbNav :items="[{ text: 'About' }]" />
  <div class="nhsuk-width-container">
    <main id="maincontent" class="nhsuk-main-wrapper" role="main">
      <div class="nhsuk-grid-row">
        <div class="nhsuk-grid-column-two-thirds">
          <h1>About this formulary</h1>
          <p class="nhsuk-lede-text">
            A specialist formulary for medicines used in paediatric endocrinology, written and maintained by the paediatric endocrine pharmacy and clinical teams.
          </p>
          <h2>Who it is for</h2>
          <p>Healthcare professionals who prescribe, dispense or give endocrine medicines to children and young people, in hospital and in primary care.</p>
          <h2>How content is maintained</h2>
          <p>Each monograph is reviewed at least every 2 years. Editors update content through a content management system and changes are approved before publication.</p>
          <div class="nhsuk-inset-text">
            <p>This is a proof of concept. Content is bundled with the website. In a future version it will be loaded from an API and managed through a CMS.</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
