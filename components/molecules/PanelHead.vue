<script setup lang="ts">
defineProps<{ title: string }>()
defineEmits(['close'])
</script>
<template>
  <div class="between">
    <h2>{{ title }}</h2>
    <button aria-label="Kapat" @click="$emit('close')">
      <AtIcon name="X" />
    </button>
  </div>
  <AtLine />
</template>
