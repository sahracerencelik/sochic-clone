export default defineNuxtRouteMiddleware(() => {
  if (import.meta.client && !useCartStore().count) return navigateTo('/sepet')
})
