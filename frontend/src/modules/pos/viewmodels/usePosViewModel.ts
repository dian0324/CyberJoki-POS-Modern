import { computed, onMounted, reactive, ref } from 'vue'

import { useToastStore } from '@/shared/stores/toast.store'

import type { CartItem, CartTotals, PosProduct } from '../models/pos.model'
import { posApi } from '../services/posApi'

const TAX_RATE = 0.11

export function usePosViewModel() {
  const toast = useToastStore()

  const products = ref<PosProduct[]>([])
  const categories = ref<string[]>(['Semua'])
  const activeCategory = ref<string>('Semua')
  const search = ref('')
  const loading = ref(true)

  const cart = reactive<{ items: CartItem[] }>({ items: [] })

  async function load() {
    loading.value = true
    try {
      const data = await posApi.products()
      products.value = data.products
      categories.value = data.categories
    } finally {
      loading.value = false
    }
  }

  const filteredProducts = computed(() => {
    const q = search.value.trim().toLowerCase()
    return products.value.filter((p) => {
      if (activeCategory.value !== 'Semua' && p.category !== activeCategory.value) return false
      if (!q) return true
      return p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    })
  })

  function add(p: PosProduct) {
    if (p.stock <= 0) {
      toast.warning('Stok habis', `${p.name} tidak tersedia.`)
      return
    }
    const existing = cart.items.find((i) => i.id === p.id)
    if (existing) {
      if (existing.qty + 1 > p.stock) {
        toast.warning('Melebihi stok', `Stok tersedia hanya ${p.stock}.`)
        return
      }
      existing.qty += 1
    } else {
      cart.items.push({ ...p, qty: 1, discount: 0 })
    }
  }

  function remove(id: string) {
    cart.items = cart.items.filter((i) => i.id !== id)
  }

  function increment(id: string) {
    const item = cart.items.find((i) => i.id === id)
    if (!item) return
    if (item.qty + 1 > item.stock) {
      toast.warning('Melebihi stok', `Stok tersedia hanya ${item.stock}.`)
      return
    }
    item.qty += 1
  }

  function decrement(id: string) {
    const item = cart.items.find((i) => i.id === id)
    if (!item) return
    item.qty -= 1
    if (item.qty <= 0) remove(id)
  }

  function clear() {
    cart.items = []
  }

  const totals = computed<CartTotals>(() => {
    const subtotal = cart.items.reduce((s, i) => s + i.price * i.qty, 0)
    const discount = cart.items.reduce((s, i) => s + i.discount * i.qty, 0)
    const taxBase = subtotal - discount
    const tax = Math.round(taxBase * TAX_RATE)
    const total = taxBase + tax
    const itemCount = cart.items.reduce((s, i) => s + i.qty, 0)
    return { subtotal, discount, tax, total, itemCount }
  })

  function checkout() {
    if (!cart.items.length) {
      toast.warning('Keranjang kosong', 'Tambahkan minimal satu produk untuk checkout.')
      return
    }
    toast.success('Pembayaran berhasil', `Total ${totals.value.itemCount} item.`)
    clear()
  }

  onMounted(load)

  return {
    products,
    categories,
    activeCategory,
    search,
    loading,
    cart,
    totals,
    filteredProducts,
    add,
    remove,
    increment,
    decrement,
    clear,
    checkout,
  }
}
