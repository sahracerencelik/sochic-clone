<script setup lang="ts">
defineOptions({ inheritAttrs: false })
defineProps<{ label: string }>()
const value = defineModel<string>()
</script>
<template>
  <label>{{ label }}<AtInput v-bind="$attrs" v-model="value" required /></label>
</template>
