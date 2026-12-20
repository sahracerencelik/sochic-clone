<script setup lang="ts">
import { profileLinks } from '~/utils/navigation';
const { menu } = storeToRefs(useCatalogStore()),
  ui = useUiStore(),
  cart = useCartStore(),
  auth = useAuthStore();
const fav = useFavoritesStore();
const open = ref(''),
  nav = computed(() => [
    ...menu.value.categories.slice(8, 9),
    ...menu.value.categories.slice(0, 8),
  ]);
</script>
<template>
  <header @keydown.esc="open = ''" @mouseleave="open = ''">
    <div class="promo">
      <NuxtLink to="/kampanya/online-ozel"
        >Seçili tasarımlarda %30’a varan indirim <span>•</span> Ücretsiz
        kargo</NuxtLink
      >
    </div>
    <div class="head" @mouseenter="open = ''">
      <AtLogo /><button
        class="desktop find"
        aria-label="Arama"
        @click="ui.panel = 'search'"
      >
        <AtIcon name="Search" />Ürün veya kategori ara
      </button>
      <div class="row">
        <button class="mobile" aria-label="Menü" @click="ui.panel = 'menu'">
          <AtIcon name="Menu" /></button
        ><NuxtLink class="desktop row" to="/magazalar"
          ><AtIcon name="MapPin" />Mağazalar</NuxtLink
        ><NuxtLink class="desktop row" to="/sayfa/bayilik"
          ><AtIcon name="Store" /> Bayimiz Ol</NuxtLink
        ><button class="mobile" aria-label="Arama" @click="ui.panel = 'search'">
          <AtIcon name="Search" />
        </button>
      </div>
      <div class="row tools">
        <NuxtLink
          class="desktop"
          aria-label="Siparişlerim"
          to="/hesap/siparisler"
          ><AtIcon name="Truck"
        /></NuxtLink>
        <div class="userbox">
          <button
            aria-label="Hesabım"
            @click="auth.user ? navigateTo('/hesap') : (ui.panel = 'login')"
          >
            <AtIcon name="UserRound" />
          </button>
          <div class="userlinks">
            <NuxtLink
              v-for="[icon, title, path] in profileLinks"
              :key="path"
              :to="path"
              ><AtIcon :name="icon" />{{ title }}</NuxtLink
            >
          </div>
        </div>
        <NuxtLink class="wishlink" aria-label="Favoriler" to="/favoriler"
          ><AtIcon name="Heart" /><ClientOnly
            ><sup v-if="fav.items.length">{{
              fav.items.length
            }}</sup></ClientOnly
          ></NuxtLink
        ><button aria-label="Sepet" @click="ui.panel = 'cart'">
          <AtIcon name="ShoppingBag" /><ClientOnly
            ><sup v-if="cart.count">{{ cart.count }}</sup></ClientOnly
          >
        </button>
      </div>
    </div>
    <nav class="desktop" @click="open = ''">
      <NuxtLink
        v-for="c in nav"
        :key="c.slug"
        :to="'/kategori/' + c.slug"
        @mouseenter="open = c.slug"
        @focus="open = c.slug"
        :aria-expanded="open === c.slug"
        >{{ c.name }}<AtIcon name="ChevronDown" /></NuxtLink
      ><NuxtLink
        class="accent"
        @mouseenter="open = ''"
        to="/kampanya/online-ozel"
        >Online Özel</NuxtLink
      ><NuxtLink @mouseenter="open = ''" class="script-link" to="/tasarla"
        >Do It Yourself</NuxtLink
      ><NuxtLink @mouseenter="open = ''" to="/blog">Blog</NuxtLink>
      <CategoryMenu v-if="open" :key="open" :slug="open" />
    </nav>
  </header>
</template>
