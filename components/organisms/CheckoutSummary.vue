<script setup lang="ts">
const { total, fee } = useCheckout(),
  cart = useCartStore()
</script>
<template>
  <section class="box stack">
    <h2>Sipariş Özeti</h2>
    <BagLine
      v-for="x in cart.items"
      :key="x.product.id + x.product.material + x.size"
      :line="x"
      readonly
    />
    <div class="between">Kargo <AtPrice :value="fee" /></div>
    <div class="between"><b>Toplam</b><AtPrice :value="total" /></div>
  </section>
</template>
