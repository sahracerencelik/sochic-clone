export function useApi<T>(path: string | (() => string)) {
  return useFetch<T>(path, { baseURL: useRuntimeConfig().public.apiBase })
}
