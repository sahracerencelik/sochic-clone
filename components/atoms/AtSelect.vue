<script setup lang="ts">
defineProps<{ options: string[] }>()
const value = defineModel<string>()
</script>
<template>
  <select v-model="value">
    <option v-for="o in options" :key="o">{{ o }}</option>
  </select>
</template>
