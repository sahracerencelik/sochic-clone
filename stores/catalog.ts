import type { Menu } from '~/types'
export const useCatalogStore = defineStore('catalog', () => {
  const menu = ref<Menu>({
    categories: [],
    collections: [],
    brands: [],
    campaigns: [],
  })
  const load = async (baseURL: string) => {
    menu.value = await $fetch<Menu>('/menu', { baseURL })
  }
  return { menu, load }
})
