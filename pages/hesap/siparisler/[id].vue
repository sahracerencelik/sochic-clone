<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore(),
  ui = useUiStore()
const id = useRoute().params.id,
  o = auth.profile.orders.find((x) => x.id === id)
</script>
<template>
  <div v-if="o" class="stack">
    <AtTitle>Sipariş #{{ o.id }}</AtTitle>
    <p>{{ o.date }} • {{ o.shipping }} • {{ o.status }}</p>
    <p>{{ o.address.name }}, {{ o.address.street }}, {{ o.address.city }}</p>
    <BagLine
      v-for="x in o.items"
      :key="x.product.id + x.product.material + x.size"
      :line="x"
      readonly
    /><b>Toplam {{ money(o.total) }}</b
    ><AtButton
      v-if="o.status === 'Hazırlanıyor'"
      @click="o.status = 'İptal edildi'"
      >Siparişi İptal Et</AtButton
    ><AtButton
      v-if="o.status === 'Teslim edildi'"
      @click="o.status = 'İade istendi'"
      >İade Talebi Oluştur</AtButton
    ><AtLink to="/hesap/siparisler">Siparişlerime dön</AtLink>
  </div>
  <EmptyBox v-else text="Sipariş bulunamadı" />
</template>
