<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart'] })
const { address, shipping, selected, total } = useCheckout(),
  auth = useAuthStore(),
  ui = useUiStore()
watch(
  () => auth.profile.addresses.map((a) => a.id),
  (ids) => {
    if (!ids.includes(address.value)) address.value = ids[0] || ''
  },
  { immediate: true },
)
</script>
<template>
  <div class="split pad">
    <div class="stack">
      <h2>Teslimat Adresi</h2>
      <div class="box" v-for="a in auth.profile.addresses" :key="a.id">
        <label
          ><input type="radio" v-model="address" :value="a.id" />
          {{ a.title }} • {{ a.name }}</label
        >
        <p>{{ a.street }}, {{ a.city }}</p>
        <button class="link" @click="ui.edit(a)">Düzenle</button>
      </div>
      <button class="link" @click="ui.edit()">Yeni Adres Ekle</button
      ><AtButton :disabled="!selected" @click="navigateTo('/odeme/kargo')"
        >Kargoya Geç</AtButton
      >
    </div>
    <CheckoutSummary />
  </div>
</template>
