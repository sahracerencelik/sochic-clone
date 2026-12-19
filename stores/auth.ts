import type { User, Profile } from '~/types'
export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null),
    profile = ref<Profile>({ orders: [], addresses: [], name: '', reviews: [] })
  return { user, profile }
})
