import type { Product, Address } from '~/types'
export const useUiStore = defineStore('ui', () => {
  const panel = ref(''),
    message = ref(''),
    product = ref<Product>(),
    address = ref<Address>()
  let timer: ReturnType<typeof setTimeout>
  function notify(s: string) {
    message.value = s
    clearTimeout(timer)
    timer = setTimeout(() => (message.value = ''), 2800)
  }
  function quick(p: Product) {
    product.value = p
    panel.value = 'quick'
  }
  function edit(a?: Address) {
    address.value = a
    panel.value = 'address'
  }
  return { panel, message, product, address, notify, quick, edit }
})
