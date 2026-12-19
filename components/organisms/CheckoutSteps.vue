<script setup lang="ts">
const steps = ['adres', 'kargo', 'odeme', 'onay']
</script>
<template>
  <div class="steps">
    <span
      v-for="(s, i) in steps"
      :key="s"
      :class="{ active: $route.path.endsWith('/' + s) }"
      >{{ i + 1 }}. {{ ['Adres', 'Kargo', 'Ödeme', 'Onay'][i] }}</span
    >
  </div>
</template>
