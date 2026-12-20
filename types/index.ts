export interface Product {
  id: number
  name: string
  category: string
  occasion: string
  recipient: string
  model: string
  tone: string
  brand: string
  collection: string
  img: number
  price: number
  discount: number
  material: string
  sizes: string[]
  rating: number
}
export interface Category {
  slug: string
  name: string
}
export interface Menu {
  categories: Category[]
  brands: string[]
  campaigns: string[]
  collections: string[]
}
export interface Banner {
  title: string
  sub: string
  url: string
  img: string
}
export interface Shop {
  id: number
  name: string
  address: string
  city: string
}
export interface ApiResponse {
  items: Product[]
  total: number
}
export interface CartItem {
  product: Product
  size: string
  qty: number
}
export interface Address {
  id: string
  title: string
  name: string
  phone: string
  city: string
  street: string
}
export interface Order {
  id: string
  date: string
  items: CartItem[]
  total: number
  address: Address
  shipping: string
  status: string
}
export interface Review {
  id: number
  name: string
  text: string
  rating: number
}
export interface User {
  name: string
  email: string
  uid: string
}
export interface Profile {
  addresses: Address[]
  orders: Order[]
  reviews: Review[]
  name: string
}
export interface Session {
  user: User | null
  login: (email: string, password: string, name?: string) => Promise<void>
  logout: () => Promise<void>
  reset: (email: string) => Promise<void>
}
