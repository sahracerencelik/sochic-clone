<script setup lang="ts">
defineProps<{ id: number | string; alt: string }>()
</script>
<template><img :src="img(id)" :alt="alt" width="400" height="400" /></template>
