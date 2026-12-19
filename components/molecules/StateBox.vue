<script setup lang="ts">
defineProps<{ busy?: boolean; failed?: boolean }>()
defineEmits(['retry'])
</script>
<template>
  <AtSpinner v-if="busy" />
  <div v-else-if="failed" class="center pad">
    <AtError message="İçerik yüklenemedi." /><AtButton @click="$emit('retry')"
      >Tekrar dene</AtButton
    >
  </div>
  <slot v-else />
</template>
