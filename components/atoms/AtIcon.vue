<script setup lang="ts">
import {
  ShoppingBag,
  ChevronDown, CreditCard, Store, ZoomIn,
  Heart,
  Search,
  UserRound,
  Menu,
  MapPin,
  ChevronRight,
  ChevronLeft,
  X,
  Plus,
  Minus,
  Trash2,
  Eye,
  SlidersHorizontal,
  Truck,
  Gift,
  Check,
  ArrowRight,
  ArrowLeft,
  Star,
} from 'lucide-vue-next'
const icons = {
  ShoppingBag,
  ChevronDown, CreditCard, Store, ZoomIn,
  Heart,
  Search,
  UserRound,
  Menu,
  MapPin,
  ChevronRight,
  ChevronLeft,
  X,
  Plus,
  Minus,
  Trash2,
  Eye,
  SlidersHorizontal,
  Truck,
  Gift,
  Check,
  ArrowRight,
  ArrowLeft,
  Star,
}
defineProps<{ name: keyof typeof icons }>()
</script>
<template>
  <component
    :is="icons[name]"
    :size="21"
    :stroke-width="1.55"
    aria-hidden="true"
  />
</template>
