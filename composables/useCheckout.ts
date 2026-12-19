export function useCheckout() {
  const address = useState('address', () => ''),
    shipping = useState('shipping', () => ''),
    auth = useAuthStore(),
    cart = useCartStore()
  const selected = computed(() =>
    auth.profile.addresses.find((a) => a.id === address.value),
  )
  const fee = computed(() => (shipping.value === 'Ekspres' ? 99 : 0))
  const total = computed(() => cart.total + fee.value)
  return { address, shipping, fee, total, selected }
}
