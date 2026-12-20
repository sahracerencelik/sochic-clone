import type { User, Address, Order, Product } from '~/types';
import { useAuthStore } from '~/stores/auth';
export default defineNuxtPlugin(async () => {
  const cfg = useRuntimeConfig().public,
    auth = useAuthStore(),
    cart = useCartStore(),
    fav = useFavoritesStore(),
    ui = useUiStore();
  const local = (key: string) =>
    JSON.parse(localStorage.getItem('atelier:' + key) || 'null');
  const put = (key: string, value: unknown) =>
    localStorage.setItem('atelier:' + key, JSON.stringify(value));
  let read = async (key: string, uid: string): Promise<unknown> =>
    local(uid + ':' + key);
  let save = async (key: string, uid: string, value: unknown) =>
    put(uid + ':' + key, value);
  let active = false;
  const names = [
    'users',
    'carts',
    'favorites',
    'orders',
    'addresses',
    'reviews',
  ];
  function snapshot() {
    return [
      auth.profile.name,
      cart.items,
      fav.items,
      auth.profile.orders,
      auth.profile.addresses,
      auth.profile.reviews,
    ];
  }
  async function restore(user: User | null) {
    const uid = user?.uid || 'guest';
    const values = await Promise.all(names.map((k) => read(k, uid)));
    active = false;
    const guest =
      !auth.user &&
      user &&
      (cart.items.length || fav.items.length || !values[0]);
    const lines = guest ? [...cart.items] : [],
      likes = guest ? [...fav.items] : [];
    auth.user = user;
    cart.items = (values[1] as typeof cart.items) || [];
    fav.items = (values[2] as typeof fav.items) || [];
    for (const x of lines) cart.add(x.product, x.size, x.qty);
    for (const x of likes) if (!fav.has(x.id)) fav.toggle(x);
    if (guest) {
      put('guest:carts', []);
      put('guest:favorites', []);
    }
    auth.profile = {
      name: String(values[0] || user?.name || ''),
      orders: (values[3] as Order[]) || [],
      addresses: (values[4] as Address[]) || [],
      reviews: (values[5] as typeof auth.profile.reviews) || [],
    };
    active = true;
    if (guest) {
      await Promise.all(
        snapshot().map((v, i) =>
          save(names[i]!, uid, JSON.parse(JSON.stringify(v))),
        ),
      );
    }
  }
  snapshot().forEach((_, i) =>
    watch(
      () => snapshot()[i],
      (value) => {
        if (active)
          save(
            names[i]!,
            auth.user?.uid || 'guest',
            JSON.parse(JSON.stringify(value)),
          ).catch(() => ui.notify('Kayıt başarısız. Bağlantıyı kontrol edin.'));
      },
      { deep: true, flush: 'sync' },
    ),
  );
  const digest = async (s: string) =>
    Array.from(
      new Uint8Array(
        await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)),
      ),
    ).join('-');
  const session = {
    async login(email: string, password: string, name?: string) {
      const uid = 'local-' + email,
        key = 'account-' + email;
      const account = local(key);
      if (name) {
        if (account || email === 'demo@example.com')
          throw Error('Bu e-posta kayıtlı.');
        put(key, { name, hash: await digest(email + password) });
      } else if (
        email === 'demo@example.com'
          ? password !== 'Demo1234'
          : !account || account.hash !== (await digest(email + password))
      )
        throw Error('E-posta veya şifre hatalı.');
      if (email === 'demo@example.com' && !local(uid + ':orders')) {
        const p = await $fetch<Product>('/products/1', {
          baseURL: cfg.apiBase,
        });
        const address: Address = {
          id: '1',
          name: 'Demo Üye',
          phone: '05550000000',
          street: 'Örnek Mahallesi 1',
          title: 'Ev',
          city: 'İstanbul',
        };
        put(uid + ':addresses', [address]);
        put(uid + ':orders', [
          {
            id: '10001',
            date: '01.12.2026',
            address,
            shipping: 'Standart',
            status: 'Teslim edildi',
            items: [{ product: p, qty: 1, size: p.sizes[0] }],
            total: cost(p),
          },
        ]);
      }
      const user = { uid, email, name: name || account?.name || 'Demo Üye' };
      await restore(user);
      put('current', user);
    },
    async logout() {
      put('current', null);
      await restore(null);
    },
    async reset(email: string) {
      if (!local('account-' + email) && email !== 'demo@example.com')
        throw Error('Örnek hesap bulunamadı.');
      return 'Demo modu • E-posta gönderimi simüle edildi.';
    },
  };
  if (cfg.firebaseKey && cfg.firebaseProject && cfg.firebaseApp) {
    const [{ initializeApp }, A, F] = await Promise.all([
      import('firebase/app'),
      import('firebase/auth'),
      import('firebase/firestore'),
    ]);
    const app = initializeApp({
      apiKey: cfg.firebaseKey,
      projectId: cfg.firebaseProject,
      appId: cfg.firebaseApp,
      authDomain: cfg.firebaseProject + '.firebaseapp.com',
    });
    const db = F.getFirestore(app),
      identity = A.getAuth(app);
    if (cfg.firebaseEmulator && cfg.firebaseProject === 'demo-chic') {
      A.connectAuthEmulator(identity, 'http://127.0.0.1:9099', {
        disableWarnings: true,
      });
      F.connectFirestoreEmulator(db, '127.0.0.1', 8080);
    }
    read = async (k, id) =>
      id === 'guest'
        ? local(id + ':' + k)
        : (await F.getDoc(F.doc(db, k, id))).data()?.value;
    save = async (k, id, value) =>
      id === 'guest'
        ? put(id + ':' + k, value)
        : F.setDoc(F.doc(db, k, id), { value });
    session.login = async (email, password, name) => {
      const { user } = await (
        name ? A.createUserWithEmailAndPassword : A.signInWithEmailAndPassword
      )(identity, email, password);
      await restore({ uid: user.uid, email, name: name || email });
    };
    session.reset = async (email) => {
      await A.sendPasswordResetEmail(identity, email);
      return 'Şifre yenileme isteği gönderildi.';
    };
    session.logout = async () => {
      await A.signOut(identity);
      await restore(null);
    };
    await identity.authStateReady();
    const u = identity.currentUser;
    await restore(
      u
        ? { uid: u.uid, email: u.email || '', name: u.displayName || '' }
        : null,
    );
  } else {
    await restore(local('current'));
  }
  return { provide: { session } };
});
