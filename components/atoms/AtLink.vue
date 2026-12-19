<script setup lang="ts">
defineProps<{ to: string }>()
</script>
<template>
  <NuxtLink class="link" :to="to"><slot /></NuxtLink>
</template>
