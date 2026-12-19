export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.client && !useAuthStore().user)
    return navigateTo({ path: '/giris', query: { next: to.fullPath } })
})
