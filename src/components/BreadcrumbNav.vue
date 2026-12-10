<script setup>
defineProps({
  items: { type: Array, required: true } // [{ text, to }]
})
</script>

<template>
  <nav class="nhsuk-breadcrumb" aria-label="Breadcrumb">
    <div class="nhsuk-width-container">
      <ol class="nhsuk-breadcrumb__list">
        <li class="nhsuk-breadcrumb__item"><RouterLink to="/">Home</RouterLink></li>
        <li v-for="item in items" :key="item.text" class="nhsuk-breadcrumb__item">
          <RouterLink v-if="item.to" :to="item.to">{{ item.text }}</RouterLink>
          <span v-else aria-current="page">{{ item.text }}</span>
        </li>
      </ol>
    </div>
  </nav>
</template>
