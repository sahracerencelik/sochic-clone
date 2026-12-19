<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart'] })
const { address, shipping, selected, total } = useCheckout(),
  auth = useAuthStore(),
  ui = useUiStore()
if (!selected.value || !shipping.value) await navigateTo('/odeme/adres')
const cart = useCartStore(),
  code = ref(''),
  busy = ref(false)
async function finish() {
  if (!selected.value || !cart.count || busy.value || code.value !== '4242')
    return
  busy.value = true
  const id = Date.now().toString()
  auth.profile.orders.unshift({
    id,
    items: JSON.parse(JSON.stringify(cart.items)),
    date: new Date().toLocaleDateString('tr-TR'),
    address: { ...selected.value },
    shipping: shipping.value,
    total: total.value,
    status: 'Hazırlanıyor',
  })
  cart.items = []
  shipping.value = ''
  await navigateTo('/odeme/onay?id=' + id, { replace: true })
}
</script>
<template>
  <div class="split pad">
    <div class="stack">
      <form class="stack" @submit.prevent="finish">
        <h2>Demo Ödeme</h2>
        <p>{{ selected?.name }} • {{ shipping }}</p>
        <AtNote>Gerçek ödeme alınmaz. Test kartı •••• 4242 seçildi.</AtNote
        ><FieldInput
          v-model="code"
          label="Test onay kodu (4242)"
          pattern="4242"
          maxlength="4"
          title="4242 yazın"
        /><label
          ><input type="checkbox" required />
          <AtLink to="/sayfa/satis" target="_blank">Satış koşullarını</AtLink>
          okudum.</label
        ><AtButton :disabled="busy">Siparişi Onayla</AtButton
        ><AtLink to="/odeme/kargo">Kargoyu değiştir</AtLink>
      </form>
    </div>
    <CheckoutSummary />
  </div>
</template>
