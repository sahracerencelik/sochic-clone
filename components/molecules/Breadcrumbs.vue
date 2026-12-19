<script setup lang="ts">
defineProps<{ title: string }>()
</script>
<template>
  <div class="row crumb">
    <AtLink to="/">Ana Sayfa</AtLink><AtIcon name="ChevronRight" />{{ title }}
  </div>
</template>
