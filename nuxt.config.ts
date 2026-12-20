process.env.NITRO_NO_UNIX_SOCKET = '1';
import { infos } from './utils/content';
export default defineNuxtConfig({
  compatibilityDate: '2025-05-01',
  modules: ['@pinia/nuxt'],
  devtools: { enabled: false },
  components: [{ path: '~/components', pathPrefix: false }],
  css: ['~/assets/main.css', '~/assets/storefront.css'],
  typescript: { strict: true },
  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      link: [{ rel: 'icon', href: '/img/1.webp' }],
    },
  },
  runtimeConfig: {
    public: {
      apiBase: 'http://127.0.0.1:3001',
      firebaseEmulator: false,
      firebaseKey: '',
      firebaseProject: '',
      firebaseApp: '',
    },
  },
  routeRules: {
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/urun/**': { ssr: true },
    '/arama': { ssr: true },
    '/marka/**': { ssr: true },
    '/kampanya/**': { ssr: true },
    '/magazalar/**': { ssr: true },
    '/koleksiyon/**': { ssr: true },
    '/sayfa/**': { prerender: true },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/olcu': { prerender: true },
    '/blog': { prerender: true },
    '/sepet': { ssr: false },
    '/odeme/**': { ssr: false },
    '/hesap': { ssr: false },
    '/hesap/**': { ssr: false },
    '/account/wishlist': { ssr: false },
    '/favoriler': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifremi-unuttum': { ssr: false },
  },
  nitro: {
    ...{ compressPublicAssets: { gzip: true, brotli: true } },
    prerender: {
      crawlLinks: false,
      routes: Object.keys(infos).map((key) => '/sayfa/' + key),
    },
  },
});
