<script setup lang="ts">
import type { Product } from '~/types'
const id = String(useRoute().params.id),
  zoom = ref(false)
const {
  data: p,
  error,
  pending,
  refresh,
} = await useApi<Product>('/products/' + id)
if (error.value?.statusCode === 404) throw createError({ statusCode: 404 })
const similar = await useApi<Product[]>('/products/' + id + '/similar')
useTitle(() => p.value?.name || 'Ürün')
</script>
<template>
  <div class="wrap">
    <StateBox :busy="pending" :failed="!!error" @retry="refresh()"
      ><template v-if="p"
        ><Breadcrumbs :title="p.name" />
        <div class="split">
          <div>
            <button
              class="gallery"
              aria-label="Yakınlaştır"
              @click="zoom = !zoom"
            >
              <AtPicture
                :class="{
                  zoom,
                  silver: p.material === 'Gümüş',
                  rose: p.material === 'Rose Kaplama',
                }"
                :id="p.img"
                :alt="p.name"
              />
            </button>
            <div class="row thumbs">
              <button aria-label="Tam görünüm" @click="zoom = false">
                <AtPicture :id="p.img" alt="Tam" /></button
              ><button aria-label="Detay" @click="zoom = true">
                <AtPicture :id="p.img" class="zoom" alt="Detay" />
              </button>
            </div>
          </div>
          <div class="stack">
            <BuyBox :p="p" />
            <details open>
              <summary>Ürün Özellikleri</summary>
              <p>
                {{ p.name }} • {{ p.material }}. Özel kutusunda sunulur. Parfüm
                ve su ile temastan koruyun.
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
