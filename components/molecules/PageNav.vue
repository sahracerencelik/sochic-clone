<script setup lang="ts">
defineProps<{ page: number; total: number }>()
defineEmits(['go'])
</script>
<template>
  <div class="row middle pad" v-if="total > 1">
    <button
      aria-label="Önceki"
      :disabled="page <= 1"
      @click="$emit('go', page - 1)"
    >
      <AtIcon name="ChevronLeft" /></button
    ><AtTag>{{ page }} / {{ total }}</AtTag
    ><button
      aria-label="Sonraki"
      :disabled="page >= total"
      @click="$emit('go', page + 1)"
    >
      <AtIcon name="ChevronRight" />
    </button>
  </div>
</template>
