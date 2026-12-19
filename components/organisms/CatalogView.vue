<script setup lang="ts">
import type { ApiResponse } from '~/types'
defineProps<{
  title: string
  result?: ApiResponse | null
  busy: boolean
  failed: boolean
}>()
defineEmits(['retry'])
const route = useRoute(),
  ui = useUiStore()
function update(page: number, sort = String(route.query.sort || '')) {
  navigateTo({ path: route.path, query: { ...route.query, page, sort } })
  window.scrollTo(0, 0)
}
function change(e: Event) {
  update(1, (e.target as HTMLSelectElement).value)
}
</script>
<template>
  <div class="wrap">
    <Breadcrumbs :title="title" /><AtTitle class="center">{{ title }}</AtTitle>
    <div class="between toolbar">
      <button class="row" @click="ui.panel = 'filter'">
        <AtIcon name="SlidersHorizontal" /> Filtrele</button
      ><span>{{ result?.total || 0 }} ürün</span
      ><select
        aria-label="Sırala"
        :value="$route.query.sort || ''"
        @change="change"
      >
        <option value="">Önerilen</option>
        <option value="new">En Yeniler</option>
        <option value="asc">Artan Fiyat</option>
        <option value="desc">Azalan Fiyat</option>
        <option value="rating">En Beğenilen</option>
      </select>
    </div>
    <StateBox :busy="busy" :failed="failed" @retry="$emit('retry')"
      ><ProductGrid
        v-if="result?.items.length"
        :items="result.items" /><EmptyBox
        v-else
        text="Eşleşen ürün yok" /><PageNav
        :page="Number($route.query.page || 1)"
        :total="Math.ceil((result?.total || 0) / 12)"
        @go="update($event)"
    /></StateBox>
  </div>
</template>
