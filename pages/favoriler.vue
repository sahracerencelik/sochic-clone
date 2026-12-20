<script setup lang="ts">
definePageMeta({ layout: 'account', alias: ['/account/wishlist'] });
const fav = useFavoritesStore();
useTitle('Favorilerim');
</script>
<template>
  <div class="wishlist">
    <h1>Favorilerim</h1>
    <ProductGrid v-if="fav.items.length" :items="fav.items" />
    <div v-else class="nohearts">
      <AtIcon name="Heart" />
      <p>Henüz favoriniz yok</p>
      <NuxtLink to="/arama" class="link">Ürünleri keşfet</NuxtLink>
    </div>
  </div>
</template>
