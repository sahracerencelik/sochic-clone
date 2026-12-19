import type { Product } from '~/types'
export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<Product[]>([])
  const has = (id: number) => items.value.some((p) => p.id === id)
  function toggle(p: Product) {
    if (has(p.id)) items.value = items.value.filter((x) => x.id !== p.id)
    else items.value.push(p)
  }
  return { items, toggle, has }
})
