<script setup lang="ts">
const { menu } = storeToRefs(useCatalogStore()),
  ui = useUiStore(),
  cart = useCartStore(),
  auth = useAuthStore();
const open = ref(''),
  nav = computed(() => [
    ...menu.value.categories.slice(8, 9),
    ...menu.value.categories.slice(0, 8),
  ]);
</script>
<template>
  <header @mouseleave="open = ''">
    <div class="promo">
      <NuxtLink to="/kampanya/online-ozel"
        >Seçili tasarımlarda %30’a varan indirim <span>•</span> Ücretsiz
        kargo</NuxtLink
      >
    </div>
    <div class="head">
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
          ><AtIcon name="Truck" /></NuxtLink
        ><button
          aria-label="Hesabım"
          @click="auth.user ? navigateTo('/hesap') : (ui.panel = 'login')"
        >
          <AtIcon name="UserRound" /></button
        ><NuxtLink aria-label="Favoriler" to="/favoriler"
          ><AtIcon name="Heart" /></NuxtLink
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
        >{{ c.name }}<AtIcon name="ChevronDown" /></NuxtLink
      ><NuxtLink
        class="accent"
        @mouseenter="open = ''"
        to="/kampanya/online-ozel"
        >Online Özel</NuxtLink
      ><NuxtLink @mouseenter="open = ''" class="script-link" to="/tasarla"
        >Kendin Tasarla</NuxtLink
      ><NuxtLink @mouseenter="open = ''" to="/blog">Blog</NuxtLink>
      <div v-if="open" class="mega">
        <div class="stack">
          <b>Keşfet</b><NuxtLink :to="'/kategori/' + open">Tümünü Gör</NuxtLink
          ><NuxtLink :to="'/kategori/' + open + '?sort=new'"
            >Yeni Gelenler</NuxtLink
          ><NuxtLink :to="'/kategori/' + open + '?sort=rating'"
            >En Sevilenler</NuxtLink
          >
        </div>
        <div class="stack">
          <b>Koleksiyonlar</b
          ><NuxtLink
            v-for="x in menu.collections.slice(0, 5)"
            :key="x"
            :to="'/koleksiyon/' + x"
            >{{ label(x) }}</NuxtLink
          >
        </div>
        <div class="stack">
          <b>Markalar</b
          ><NuxtLink
            v-for="x in menu.brands.slice(0, 5)"
            :key="x"
            :to="'/marka/' + x"
            >{{ x }}</NuxtLink
          >
        </div>
        <NuxtLink to="/tasarla"
          ><AtPicture :id="23" alt="Charm" />Kendi Takını Tasarla</NuxtLink
        >
      </div>
    </nav>
  </header>
</template>
