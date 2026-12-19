<script setup lang="ts">
defineProps<{ value: number }>()
</script>
<template>
  <span>{{ money(value) }}</span>
</template>
