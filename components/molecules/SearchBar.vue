<script setup lang="ts">
const value = defineModel<string>()
defineEmits(['search'])
</script>
<template>
  <form class="search" @submit.prevent="$emit('search')">
    <AtInput
      v-model="value"
      aria-label="Ürün ara"
      placeholder="Ne aramıştınız?"
    /><button aria-label="Ara"><AtIcon name="Search" /></button>
  </form>
</template>
