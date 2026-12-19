export function useDebounce(value: Ref<string>) {
  const query = ref('')
  watch(value, (v, _, onCleanup) => {
    const id = setTimeout(() => (query.value = v), 260)
    onCleanup(() => clearTimeout(id))
  })
  return query
}
