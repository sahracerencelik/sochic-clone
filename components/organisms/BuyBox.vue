<script setup lang="ts">
import type { Product } from '~/types';
const props = defineProps<{ p: Product }>();
const { qty, size, add } = usePurchase(props.p);
const details = ref('');
const metal = defineModel<string>('metal', { default: '' });
const choice = computed(() => metal.value || props.p.material);
const colors = computed(() =>
  ['erkek', 'aksesuar'].includes(props.p.category)
    ? [props.p.material]
    : props.p.material === '14 Ayar Altın'
      ? ['14 Ayar Altın']
      : ['Altın Kaplama', 'Gümüş', 'Rose Kaplama'],
);
</script>
<template>
  <div class="purchase">
    <h2>{{ p.name }} · {{ choice }}</h2>
    <AtNote>Ürün Kodu: AT-{{ String(p.id).padStart(6, '0') }}</AtNote>
    <button class="row link" @click="details = details === 'pay' ? '' : 'pay'">
      <AtIcon name="CreditCard" />Kredi Kartına 3 Taksit
    </button>
    <p v-if="details === 'pay'">
      3 × yaklaşık {{ money(cost(p) / 3) }}. Taksitler örnek hesaplamadır.
    </p>
    <button
      class="row link"
      @click="details = details === 'delivery' ? '' : 'delivery'"
    >
      <AtIcon name="Truck" />Tahmini kargoya veriliş
    </button>
    <p v-if="details === 'delivery'">
      1–2 iş günü içinde. <AtLink to="/sayfa/kargo">Teslimat koşulları</AtLink>
    </p>
    <NuxtLink
      class="link"
      v-if="p.img >= 87 && p.img <= 92"
      :to="'/tasarla?model=' + p.img"
      >Do It Yourself · İsim veya sembol ekle</NuxtLink
    >
    <h3>{{ colors.length === 1 ? 'Materyal' : 'Renk' }}</h3>
    <div class="row finishes">
      <button
        v-for="c in colors"
        :key="c"
        :aria-pressed="choice === c"
        @click="metal = c"
      >
        {{
          c === 'Gümüş'
            ? 'Gümüş'
            : c === 'Altın Kaplama'
              ? 'Sarı Altın Kaplama'
              : c
        }}
      </button>
    </div>
    <div class="row sizes">
      <label v-if="p.sizes.length > 1"
        >Ölçü <AtSelect v-model="size" :options="p.sizes" /></label
      ><QtyPicker v-model="qty" />
      <AtLink v-if="p.sizes.length > 2" to="/olcu">Ölçümü bul</AtLink>
    </div>
    <div class="buy-row">
      <ProductPrice :p="p" /><AtButton
        class="grow"
        aria-label="Sepete Ekle"
        @click="add(choice)"
        >Sepete Ekle</AtButton
      >
    </div>
    <div class="savings" v-if="p.discount">
      <span>-%{{ p.discount }}</span
      ><span>Kazancınız: {{ money(p.price - cost(p)) }}</span>
    </div>
    <div class="row metadata">
      <AtRating :value="p.rating" /><AtLink :to="'/marka/' + p.brand">{{
        p.brand
      }}</AtLink
      ><AtLink :to="'/koleksiyon/' + p.collection"
        >{{ label(p.collection) }} koleksiyonu</AtLink
      >
    </div>
  </div>
</template>
