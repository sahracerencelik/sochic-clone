import type { Product, CartItem } from '~/types'
export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const count = computed(() => items.value.reduce((s, x) => s + x.qty, 0))
  const total = computed(() =>
    items.value.reduce((s, x) => s + cost(x.product) * x.qty, 0),
  )
  function add(product: Product, size: string, qty = 1) {
    const line = items.value.find(
      (x) => x.product.id === product.id && x.product.material === product.material && x.size === size,
    )
    if (line) line.qty += qty
    else items.value.push({ product, size, qty })
  }
  return { items, count, total, add }
})
