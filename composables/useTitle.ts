export function useTitle(title: string | (() => string)) {
  const name = () =>
    (typeof title === 'string' ? title : title()) + ' | CHIC Atelier'
  useSeoMeta({
    title: name,
    ogTitle: name,
    description: () => name() + ' • Takı ve aksesuar koleksiyonunu keşfedin.',
    ogDescription: name,
    ogType: 'website',
    ogImage: '/img/hero.webp',
  })
}
