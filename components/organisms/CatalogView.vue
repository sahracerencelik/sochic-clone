<script setup lang="ts">
import type { ApiResponse } from '~/types';
defineProps<{
  title: string;
  result?: ApiResponse | null;
  busy: boolean;
  failed: boolean;
}>();
defineEmits(['retry']);
const route = useRoute(),
  ui = useUiStore();
const fields: Record<string, string> = {
  occasion: 'Hediye Hangi Gün',
  recipient: 'Hediye Kime',
  collection: 'Koleksiyon',
  size: 'Ölçü',
  material: 'Materyal',
  tone: 'Materyal Rengi',
  model: 'Model',
  brand: 'Marka',
};
const scope = computed(
  () =>
    (
      ({
        kategori: 'category',
        marka: 'brand',
        koleksiyon: 'collection',
      }) as Record<string, string>
    )[route.path.split('/')[1] || ''],
);
const { data: options } = await useApi<Record<string, string[]>>(
  () =>
    '/facets' +
    (scope.value
      ? '?' +
        scope.value +
        '=' +
        encodeURIComponent(String(route.params.slug)) +
        (route.query.tur
          ? '&tur=' + encodeURIComponent(String(route.query.tur))
          : '')
      : ''),
);
function update(key: string, value: string | number) {
  const query = { ...route.query, page: undefined, [key]: value || undefined };
  navigateTo({ path: route.path, query });
  if (key === 'page') window.scrollTo(0, 0);
}
function change(key: string, e: Event) {
  update(key, (e.target as HTMLSelectElement).value);
}
const active = computed(() =>
  Object.keys(route.query).some(
    (k) => !['page', 'sort', 'q'].includes(k) && route.query[k],
  ),
);
</script>
<template>
  <div class="wrap catalog">
    <Breadcrumbs :title="title" />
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
    <div class="toolbar">
      <button aria-label="Filtrele" class="row" @click="ui.panel = 'filter'">
        <AtIcon name="SlidersHorizontal" /> Sırala / Filtrele
        <AtIcon name="ChevronDown" />
      </button>
      <select
        aria-label="Sırala"
        :value="$route.query.sort || ''"
        @change="change('sort', $event)"
      >
        <option value="">Önerilen</option>
        <option value="new">En Yeniler</option>
        <option value="asc">Artan Fiyat</option>
        <option value="desc">Azalan Fiyat</option>
        <option value="rating">En Beğenilen</option>
      </select>
      <template v-for="(name, key) in fields" :key="key">
        <select
          v-if="
            options?.[key]?.length &&
            key !== scope &&
            options[key]?.[0] !== 'Standart'
          "
          :aria-label="name"
          :class="{ chosen: route.query[key] }"
          :value="route.query[key] || ''"
          @change="change(key, $event)"
        >
          <option value="">{{ name }}</option>
          <option v-for="v in options[key]" :key="v" :value="v">
            {{ key === 'collection' ? label(v) : v }}
          </option>
        </select>
      </template>
      <button
        :class="{ chosen: route.query.sale }"
        @click="update('sale', route.query.sale ? '' : '1')"
      >
        İndirimli Ürünler
      </button>
      <NuxtLink
        class="link"
        v-if="active"
        :to="{
          path: route.path,
          query: { q: route.query.q, sort: route.query.sort },
        }"
        >Filtreleri temizle</NuxtLink
      >
    </div>
    <StateBox :busy="busy" :failed="failed" @retry="$emit('retry')">
      <ProductGrid v-if="result?.items.length" :items="result.items" />
      <EmptyBox v-else text="Eşleşen ürün yok" />
      <PageNav
        :page="Number(route.query.page || 1)"
        :total="Math.ceil((result?.total || 0) / 12)"
        @go="update('page', $event)"
      />
    </StateBox>
  </div>
</template>
