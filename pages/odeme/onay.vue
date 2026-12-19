<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: 'auth' })
const id = useRoute().query.id,
  order = useAuthStore().profile.orders.find((x) => x.id === id)
</script>
<template>
  <div class="center pad" v-if="order">
    <AtIcon name="Check" /><AtTitle>Siparişiniz alındı</AtTitle>
    <p>Demo sipariş #{{ order.id }} • {{ money(order.total) }}</p>
    <NuxtLink class="btn" :to="'/hesap/siparisler/' + order.id"
      >Sipariş Detayı</NuxtLink
    >
  </div>
  <EmptyBox v-else text="Sipariş bulunamadı" />
</template>
