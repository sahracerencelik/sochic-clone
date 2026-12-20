<script setup lang="ts">
defineProps<{ options: string[]; titles: Record<string, string> }>();
const selected = defineModel<string[]>({ required: true });
</script>
<template>
  <div class="facet-choices">
    <label v-for="value in options" :key="value"
      >{{ titles[value] || value
      }}<input type="checkbox" :value="value" v-model="selected"
    /></label>
  </div>
</template>
