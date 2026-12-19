<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ p: Product }>()
const { qty, size, add } = usePurchase(props.p),
  fav = useFavoritesStore()
</script>
<template>
  <div class="stack">
    <AtLink :to="'/marka/' + p.brand">{{ p.brand }}</AtLink>
    <h2>{{ p.name }}</h2>
    <AtNote>{{ p.material }} • Ürün kodu AT-{{ p.id }}</AtNote
    ><AtRating :value="p.rating" /><ProductPrice :p="p" /><label
      >Ölçü<AtSelect v-model="size" :options="p.sizes" /></label
    ><AtLink v-if="p.sizes.length > 2" to="/olcu">Ölçümü nasıl bulurum?</AtLink>
    <div class="row">
      <QtyPicker v-model="qty" /><AtButton class="grow" @click="add"
        >Sepete Ekle</AtButton
      ><button aria-label="Favori" @click="fav.toggle(p)">
        <ClientOnly
          ><AtIcon name="Heart" :fill="fav.has(p.id) ? 'currentColor' : 'none'"
        /></ClientOnly>
      </button>
    </div>
    <AtLink :to="'/koleksiyon/' + p.collection"
      >{{ label(p.collection) }} koleksiyonu</AtLink
    >
  </div>
</template>
