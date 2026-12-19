<script setup lang="ts">
import type { Product } from '~/types'
const q = ref(''),
  term = useDebounce(q),
  ui = useUiStore()
const { data, error, pending, refresh } = useApi<Product[]>(
  () => '/suggestions?q=' + encodeURIComponent(term.value),
)
</script>
<template>
  <SearchBar
    v-model="q"
    @search="
      ui.panel = '';
      navigateTo({ path: '/arama', query: { q } })
    "
  />
  <h3>{{ q ? 'Öneriler' : 'Popüler Ürünler' }}</h3>
  <StateBox :busy="pending" :failed="!!error" @retry="refresh()"
    ><NuxtLink
      class="bagline"
      v-for="p in data"
      :key="p.id"
      :to="'/urun/' + p.id"
      ><AtPicture :id="p.img" :alt="p.name" />{{ p.name }}</NuxtLink
    >
    <p v-if="!data?.length">Sonuç bulunamadı.</p></StateBox
  >
</template>
