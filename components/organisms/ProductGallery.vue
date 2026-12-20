<script setup lang="ts">
import type { Product } from '~/types';
const props = defineProps<{ p: Product; metal: string }>();
const fav = useFavoritesStore(),
  index = ref(0),
  zoom = ref(false);
const shots = computed(() => [props.p.img, props.p.img]);
function select(i: number) {
  index.value = i;
  zoom.value = false;
}
</script>
<template>
  <div class="product-media">
    <div class="vertical-thumbs">
      <button
        v-for="(id, i) in shots"
        :key="i"
        :aria-label="i ? 'Detay' : 'Tam görünüm'"
        :aria-pressed="i === index"
        @click="select(i)"
      >
        <AtPicture
          :id="id"
          :alt="p.name"
          :class="{
            zoom: i,
            silver: metal === 'Gümüş',
            rose: metal === 'Rose Kaplama',
          }"
        />
      </button>
    </div>
    <div class="focus-photo">
      <button class="gallery" aria-label="Yakınlaştır" @click="zoom = !zoom">
        <AtPicture
          :id="p.img"
          :alt="p.name"
          :style="{
            transform: 'scale(' + (zoom ? 2.1 : index ? 1.42 : 1) + ')',
          }"
          :class="{ silver: metal === 'Gümüş', rose: metal === 'Rose Kaplama' }"
        />
      </button>
      <button aria-label="Favori" class="p-heart" @click="fav.toggle(p)">
        <ClientOnly
          ><AtIcon name="Heart" :fill="fav.has(p.id) ? 'currentColor' : 'none'"
        /></ClientOnly>
      </button>
      <div v-if="p.discount" class="offer-flag">
        <small>SEÇİLİ TASARIM</small>İndirimli Fiyat
      </div>
      <span class="instalment">PEŞİN FİYATINA<strong>3</strong>TAKSİT</span>
      <button
        class="magnify"
        aria-label="Büyüt veya küçült"
        @click="zoom = !zoom"
      >
        <AtIcon name="ZoomIn" />
      </button>
    </div>
  </div>
</template>
