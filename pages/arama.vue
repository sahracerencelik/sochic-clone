<script setup lang="ts">
import type { ApiResponse } from '~/types'
const route = useRoute(),
  slug = String(route.params.slug || ''),
  menu = useCatalogStore().menu

const title = computed(() =>
  route.query.q ? '“' + route.query.q + '” araması' : 'Tüm Ürünler',
)
useTitle(() => title.value)
const { data, error, pending, refresh } = await useApi<ApiResponse>(
  () =>
    '/search?' +
    new URLSearchParams({
      ...Object.fromEntries(
        Object.entries(route.query).map(([k, v]) => [k, String(v)]),
      ),
      limit: '12',
    }),
)
</script>
<template>
  <CatalogView
    :title="title"
    :result="data"
    :busy="pending"
    :failed="!!error"
    @retry="refresh()"
  />
</template>
