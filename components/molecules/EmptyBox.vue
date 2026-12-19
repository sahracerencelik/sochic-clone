<script setup lang="ts">
defineProps<{ text: string }>()
</script>
<template>
  <div class="center pad">
    <AtTitle>{{ text }}</AtTitle
    ><AtLink to="/arama">Ürünleri keşfet</AtLink>
  </div>
</template>
