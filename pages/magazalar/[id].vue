<script setup lang="ts">
import type { Shop } from '~/types'
const { data, error, pending, refresh } = await useApi<Shop>(
  '/shops/' + useRoute().params.id,
)
if (error.value?.statusCode === 404) throw createError({ statusCode: 404 })
useTitle(() => data.value?.name || 'Mağaza')
</script>
<template>
  <div class="narrow">
    <StateBox :busy="pending" :failed="!!error" @retry="refresh()"
      ><AtTitle>{{ data?.name }}</AtTitle>
      <p>{{ data?.address }}</p>
      <p>Her gün 10.00 – 21.00 • Örnek mağaza</p>
      <AtLink to="/magazalar">Tüm Mağazalar</AtLink></StateBox
    >
  </div>
</template>
