<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart'] })
const { address, shipping, selected, total } = useCheckout(),
  auth = useAuthStore(),
  ui = useUiStore()
if (!selected.value) await navigateTo('/odeme/adres')
if (!shipping.value) shipping.value = 'Standart'
</script>
<template>
  <div class="split pad">
    <div class="stack">
      <h2>Kargo Seçimi</h2>
      <label class="box" v-for="s in ['Standart', 'Ekspres']" :key="s"
        ><input type="radio" v-model="shipping" :value="s" /> {{ s }} •
        {{
          s === 'Standart' ? '3–5 iş günü, ücretsiz' : '1–2 iş günü, 99 TL'
        }}</label
      ><AtButton @click="navigateTo('/odeme/odeme')">Ödemeye Geç</AtButton
      ><AtLink to="/odeme/adres">Adresi değiştir</AtLink>
    </div>
    <CheckoutSummary />
  </div>
</template>
