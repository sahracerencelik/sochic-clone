<script setup lang="ts">
import type { Product } from '~/types'
defineProps<{ items: Product[] }>()
const fav = useFavoritesStore(),
  ui = useUiStore(),
  mounted = ref(false)
onMounted(() => (mounted.value = true))
</script>
<template>
  <div class="grid">
    <ProductTile
      v-for="p in items"
      :key="p.id"
      :p="p"
      :liked="mounted && fav.has(p.id)"
      @like="
        fav.toggle(p);
        ui.notify(
          fav.has(p.id) ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı',
        )
      "
      @preview="ui.quick(p)"
    />
  </div>
</template>
