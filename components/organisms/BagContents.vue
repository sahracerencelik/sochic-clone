<script setup lang="ts">
const cart = useCartStore()
</script>
<template>
  <div class="stack" v-if="cart.count">
    <BagLine
      v-for="(x, i) in cart.items"
      :key="x.product.id + x.product.material + x.size"
      :line="x"
      @remove="cart.items.splice(i, 1)"
      @change="x.qty = $event"
    />
    <div class="between"><b>Toplam</b><AtPrice :value="cart.total" /></div>
    <NuxtLink class="btn" v-if="$route.path !== '/sepet'" to="/sepet"
      >Sepete Git</NuxtLink
    ><NuxtLink class="btn" to="/odeme/adres">Alışverişi Tamamla</NuxtLink>
  </div>
  <EmptyBox v-else text="Sepetiniz boş" />
</template>
