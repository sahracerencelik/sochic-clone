import type { Product } from '~/types'
export function usePurchase(p: Product) {
  const size = ref(p.sizes[0]!),
    qty = ref(1),
    ui = useUiStore(),
    cart = useCartStore()
  function add(material = p.material) {
    cart.add({ ...p, material }, size.value, qty.value)
    ui.panel = 'cart'
  }
  return { size, qty, add }
}
