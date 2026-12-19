<script setup lang="ts">
const props = defineProps<{ mode: string }>()
const session = useAuth(),
  route = useRoute(),
  ui = useUiStore(),
  email = ref(''),
  name = ref(''),
  password = ref(''),
  error = ref(''),
  busy = ref(false)
async function submit() {
  busy.value = true
  error.value = ''
  try {
    if (props.mode === 'reset') {
      ui.notify(await session.reset(email.value))
      return
    }
    await session.login(
      email.value.toLowerCase(),
      password.value,
      props.mode === 'register' ? name.value : undefined,
    )
    ui.panel = ''
    const next = String(route.query.next || '')
    await navigateTo(/^\/(hesap|odeme)(\/|$)/.test(next) ? next : '/hesap')
  } catch (e) {
    error.value =
      e instanceof Error && !e.message.includes('Firebase')
        ? e.message
        : 'İşlem başarısız. Bilgilerinizi kontrol edin.'
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <form class="stack" @submit.prevent="submit">
    <h2>
      {{
        mode === 'register'
          ? 'Üye Ol'
          : mode === 'reset'
            ? 'Şifremi Unuttum'
            : 'Giriş Yap'
      }}
    </h2>
    <AtNote>Öğrenci projesi • Yalnızca test verisi kullanın.</AtNote
    ><FieldInput
      v-if="mode === 'register'"
      v-model.trim="name"
      label="Ad Soyad"
      minlength="3"
    /><FieldInput label="E-posta" type="email" v-model="email" /><FieldInput
      v-if="mode !== 'reset'"
      label="Şifre (en az 6 karakter)"
      type="password"
      minlength="6"
      v-model="password"
    /><AtError :message="error" /><AtButton :disabled="busy">{{
      mode === 'register'
        ? 'Üye Ol'
        : mode === 'reset'
          ? 'Yenileme isteği gönder'
          : 'Giriş Yap'
    }}</AtButton
    ><AtLink v-if="mode === 'login'" to="/sifremi-unuttum"
      >Şifremi unuttum</AtLink
    ><NuxtLink
      v-if="mode === 'login'"
      class="btn outline"
      :to="{ path: '/kayit', query: $route.query }"
      >Üye Ol</NuxtLink
    ><AtLink v-else to="/giris">Giriş Yap</AtLink
    ><button
      v-if="mode === 'login' && !$config.public.firebaseKey"
      type="button"
      class="link"
      @click="
        email = 'demo@example.com';
        password = 'Demo1234';
        submit()
      "
    >
      Demo hesabıyla devam et
    </button>
  </form>
</template>
