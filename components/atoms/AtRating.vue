<script setup lang="ts">
defineProps<{ value: number }>()
</script>
<template>
  <span class="rating">★ {{ value }} / 5</span>
</template>
