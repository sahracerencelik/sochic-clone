<script setup lang="ts">
import type { Shop } from '~/types'
useTitle('Mağazalar')
const city = ref(''),
  { data, error, pending, refresh } = await useApi<Shop[]>('/shops')
</script>
<template>
  <div class="narrow stack">
    <AtTitle>Mağazalar</AtTitle
    ><StateBox :busy="pending" :failed="!!error" @retry="refresh()"
      ><label
        >Şehir<select v-model="city">
          <option value="">Tüm şehirler</option>
          <option v-for="c in new Set(data?.map((s) => s.city))" :key="c">
            {{ c }}
          </option>
        </select></label
      ><NuxtLink
        class="box between"
        v-for="s in data?.filter((s) => !city || s.city === city)"
        :key="s.id"
        :to="'/magazalar/' + s.id"
        >{{ s.name }}<AtIcon name="ChevronRight" /></NuxtLink
      ><EmptyBox v-if="!data?.length" text="Mağaza bulunamadı"
    /></StateBox>
  </div>
</template>
