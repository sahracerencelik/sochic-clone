<script setup lang="ts">
defineProps<{ error: { statusCode: number } }>()
</script>
<template>
  <main class="center pad">
    <AtLogo /><AtTitle>{{
      error.statusCode === 404 ? '404 • Sayfa bulunamadı' : 'Bir hata oluştu'
    }}</AtTitle
    ><AtButton @click="clearError({ redirect: '/' })">Ana sayfaya dön</AtButton>
  </main>
</template>
