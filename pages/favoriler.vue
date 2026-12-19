<script setup lang="ts">
const fav = useFavoritesStore()
useTitle('Favorilerim')
</script>
<template>
  <div class="wrap">
    <AtTitle>Favorilerim</AtTitle
    ><ProductGrid v-if="fav.items.length" :items="fav.items" /><EmptyBox
      v-else
      text="Henüz favoriniz yok"
    />
  </div>
</template>
