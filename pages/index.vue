<script setup lang="ts">
import type { Banner, ApiResponse } from '~/types'
useTitle('Takı ve Mücevher')
const menu = useCatalogStore().menu
const { data, error, pending, refresh } = await useApi<Banner[]>('/banners')
const picks = await useApi<ApiResponse>('/products?limit=4')
</script>
<template>
  <div>
    <StateBox :busy="pending" :failed="!!error" @retry="refresh()"
      ><HeroCarousel v-if="data?.length" :slides="data" /><EmptyBox
        v-else
        text="Kampanya bulunamadı"
    /></StateBox>
    <div class="wrap home">
      <h2 class="center">Kategorileri Keşfedin</h2>
      <div class="cats">
        <NuxtLink
          v-for="(c, i) in menu.categories.slice(0, 6)"
          :key="c.slug"
          :to="'/kategori/' + c.slug"
          ><AtPicture :id="[1, 14, 5, 9, 16, 4][i]!" :alt="c.name" /><span>{{
            c.name
          }}</span></NuxtLink
        >
      </div>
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
      <h2>Koleksiyonlar</h2>
      <div class="row wraprow">
        <NuxtLink
          class="tag"
          v-for="s in menu.collections"
          :key="s"
          :to="'/koleksiyon/' + s"
          >{{ label(s) }}</NuxtLink
        >
      </div>
    </div>
  </div>
</template>
