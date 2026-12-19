<script setup lang="ts">
const route = useRoute(),
  ui = useUiStore(),
  catalog = useCatalogStore(),
  base = useRuntimeConfig().public.apiBase
await callOnce('menu', () =>
  catalog.load(base).catch(() => ui.notify('Katalog servisine ulaşılamadı.')),
)
watch(
  () => route.fullPath,
  () => (ui.panel = ''),
)
useTitle(() => label(route.path.split('/').pop() || 'Takı Koleksiyonu'))
</script>
<template>
  <NuxtLoadingIndicator color="#794930" /><NuxtLayout><NuxtPage /></NuxtLayout
  ><ClientOnly><OverlayHost /></ClientOnly>
</template>
