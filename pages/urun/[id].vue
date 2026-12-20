<script setup lang="ts">
import type { Product } from '~/types';
const id = String(useRoute().params.id),
  metal = ref('');
const {
  data: p,
  error,
  pending,
  refresh,
} = await useApi<Product>('/products/' + id);
if (error.value?.statusCode === 404) throw createError({ statusCode: 404 });
const similar = await useApi<Product[]>('/products/' + id + '/similar');
useTitle(() => p.value?.name || 'Ürün');
</script>
<template>
  <div class="wrap detail-page">
    <StateBox :busy="pending" :failed="!!error" @retry="refresh()"
      ><template v-if="p"
        ><Breadcrumbs :title="p.name" />
        <div class="split">
          <ProductGallery :p="p" :metal="metal || p.material" />
          <div class="stack">
            <BuyBox :p="p" v-model:metal="metal" />
            <details>
              <summary>Ürün Açıklaması</summary>
              <p>
                {{ p.name }} • {{ metal || p.material }}. Özel kutusunda
                sunulur. Parfüm ve su ile temastan koruyun.
              </p>
            </details>
            <details>
              <summary>Teslimat ve İade</summary>
              <AtLink to="/sayfa/kargo">Gönderim koşulları</AtLink> ·
              <AtLink to="/sayfa/iade">İade</AtLink>
            </details>
            <ReviewPanel :p="p" />
          </div>
        </div>
        <h2 class="section">Benzer Ürünler</h2>
        <StateBox
          :busy="similar.pending.value"
          :failed="!!similar.error.value"
          @retry="similar.refresh()"
          ><ProductGrid
            :items="similar.data.value || []" /></StateBox></template
    ></StateBox>
  </div>
</template>
