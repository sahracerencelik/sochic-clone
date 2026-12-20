<script setup lang="ts">
import type { ApiResponse } from '~/types';
defineProps<{
  title: string;
  result?: ApiResponse | null;
  busy: boolean;
  failed: boolean;
}>();
defineEmits(['retry']);
const route = useRoute();
function paginate(page: number) {
  navigateTo({ path: route.path, query: { ...route.query, page } });
  window.scrollTo(0, 0);
}
</script>
<template>
  <div class="wrap catalog">
    <Breadcrumbs :title="title" />
    <div class="catalog-intro">
      <div class="result-head">
        <AtTitle>{{ title }}</AtTitle><span
          >({{ result?.total || 0 }} sonuç)</span
        >
      </div>
      <div class="menbar" v-if="route.params.slug === 'erkek'">
        <NuxtLink to="/kategori/erkek" :class="{ selected: !route.query.tur }"
          >Tümü</NuxtLink
        >
        <template v-for="(x, i) in categoryLinks.erkek" :key="x.label"
          ><NuxtLink
            v-if="menSections.includes(i)"
            :to="sectionUrl('erkek', x.label)"
            :class="{ selected: x.label === route.query.tur }"
            >{{ x.label }}</NuxtLink
          ></template
        >
      </div>
      <FilterPanel :total="result?.total || 0" />
    </div>
    <StateBox :busy="busy" :failed="failed" @retry="$emit('retry')">
      <ProductGrid v-if="result?.items.length" :items="result.items" />
      <EmptyBox v-else text="Eşleşen ürün yok" />
      <PageNav
        :page="Number(route.query.page || 1)"
        :total="Math.ceil((result?.total || 0) / 12)"
        @go="paginate($event)"
      />
    </StateBox>
  </div>
</template>
