<script setup>
defineProps({ status: { type: String, required: true } })
const labels = { published: 'Published', draft: 'In development', review: 'Under review' }
const classes = { published: 'nhsuk-tag--green', draft: 'nhsuk-tag--grey', review: 'nhsuk-tag--yellow' }
</script>

<template>
  <strong class="nhsuk-tag" :class="classes[status]">{{ labels[status] || status }}</strong>
</template>
