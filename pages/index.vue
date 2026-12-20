<script setup lang="ts">
import type { Banner, ApiResponse } from '~/types';
useTitle('Takı ve Mücevher');
useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: '/img/gifts-small.webp',
      media: '(max-width: 720px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/img/gifts.webp',
      media: '(min-width: 721px)',
    },
  ],
});
const menu = useCatalogStore().menu;
const { data, error, pending, refresh } = await useApi<Banner[]>('/banners');
const picks = await useApi<ApiResponse>('/products?limit=4');
const track = ref<HTMLElement>();
const photos = [26, 27, 28, 29, 4, 9, 16, 1];
function slide(dir: number) {
  track.value?.scrollBy({
    left: dir * track.value.clientWidth * 0.8,
    behavior: 'smooth',
  });
}
</script>
<template>
  <div>
    <StateBox :busy="pending" :failed="!!error" @retry="refresh()">
      <HeroCarousel v-if="data?.length" :slides="data" />
      <EmptyBox v-else text="Kampanya bulunamadı" />
    </StateBox>
    <div class="wrap storefront">
      <div class="category-band">
        <h2>CHIC Atelier Dünyasını <br />Keşfedin</h2>
        <div class="cats">
          <NuxtLink
            v-for="(idx, i) in [0, 1, 2, 3, 7, 4]"
            :key="idx"
            :to="'/kategori/' + menu.categories[idx]?.slug"
          >
            <AtPicture :id="30 + i + '-small'" alt="" /><span>{{
              menu.categories[idx]?.name
            }}</span>
          </NuxtLink>
        </div>
      </div>
      <section class="collection-area">
        <NuxtLink class="editorial" to="/kategori/pirlanta"
          ><AtPicture id="29-small" loading="lazy" alt="Pırlanta yüzükler" />
          <div>
            ATELIER DIAMOND <small>Laboratuvar pırlantalarını keşfet →</small>
          </div></NuxtLink
        >
        <div class="between">
          <div>
            <h2>CHIC Atelier KOLEKSİYONLARI</h2>
            <b>Tarzınıza uygun tasarımları keşfedin</b>
          </div>
          <div class="row">
            <button aria-label="Önceki koleksiyonlar" @click="slide(-1)">
              <AtIcon name="ChevronLeft" /></button
            ><button aria-label="Sonraki koleksiyonlar" @click="slide(1)">
              <AtIcon name="ChevronRight" />
            </button>
          </div>
        </div>
        <div ref="track" class="track">
          <NuxtLink
            v-for="(s, j) in menu.collections"
            :key="s"
            :to="'/koleksiyon/' + s"
          >
            <AtPicture
              :id="photos[j % photos.length]!"
              loading="lazy"
              alt=""
            />{{ label(s) }}</NuxtLink
          >
        </div>
      </section>
      <div class="between section">
        <h2>Editörün Seçimi</h2>
        <AtLink to="/arama">Tümünü Gör</AtLink>
      </div>
      <StateBox
        :failed="!!picks.error.value"
        :busy="picks.pending.value"
        @retry="picks.refresh()"
        ><ProductGrid v-if="picks.data.value" :items="picks.data.value.items"
      /></StateBox>
      <div class="feature">
        <AtPicture :id="25" alt="Yonca charm" />
        <div>
          <span>ATELIER STÜDYO</span>
          <h2>Kendi Takını Tasarla</h2>
          <NuxtLink class="btn" to="/tasarla">Tasarlamaya Başla</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
