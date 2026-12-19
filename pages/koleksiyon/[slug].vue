<script setup lang="ts">
import type { ApiResponse } from '~/types'
const route = useRoute(),
  slug = String(route.params.slug || ''),
  menu = useCatalogStore().menu
if (!menu.collections.includes(slug)) throw createError({ statusCode: 404 })
const title = computed(() => label(slug))
useTitle(() => title.value)
const { data, error, pending, refresh } = await useApi<ApiResponse>(
  () =>
    '/products?' +
    new URLSearchParams({
      ...Object.fromEntries(
        Object.entries(route.query).map(([k, v]) => [k, String(v)]),
      ),
      collection: slug,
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
