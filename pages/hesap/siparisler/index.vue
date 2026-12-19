<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore(),
  ui = useUiStore()
</script>
<template>
  <div class="stack">
    <AtTitle>Siparişlerim</AtTitle
    ><EmptyBox
      v-if="!auth.profile.orders.length"
      text="Henüz sipariş yok"
    /><NuxtLink
      class="box between wraprow"
      v-for="o in auth.profile.orders"
      :key="o.id"
      :to="'/hesap/siparisler/' + o.id"
      ><b>#{{ o.id }}</b
      >{{ o.date }} <AtTag>{{ o.status }}</AtTag><AtPrice
        :value="o.total" /><AtIcon name="ChevronRight"
    /></NuxtLink>
  </div>
</template>
