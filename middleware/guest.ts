export default defineNuxtRouteMiddleware(() => {
  if (import.meta.client && useAuthStore().user) return navigateTo('/hesap')
})
