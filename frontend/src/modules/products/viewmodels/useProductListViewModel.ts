import { computed, onMounted, ref, watch } from 'vue'

import { useToastStore } from '@/shared/stores/toast.store'

import type { Product } from '../models/product.model'
import { productApi, type ProductListParams } from '../services/productApi'

export function useProductListViewModel() {
  const toast = useToastStore()

  const loading = ref(true)
  const items = ref<Product[]>([])
  const total = ref(0)
  const page = ref(1)
  const pageSize = ref(20)
  const search = ref('')
  const category = ref('')

  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / pageSize.value)))

  async function load() {
    loading.value = true
    try {
      const params: ProductListParams = {
        page: page.value,
        page_size: pageSize.value,
      }
      if (search.value) params.search = search.value
      if (category.value) params.category = category.value

      const result = await productApi.list(params)
      items.value = result.items
      total.value = result.total
    } catch {
      toast.danger('Gagal memuat', 'Tidak bisa memuat daftar produk.')
    } finally {
      loading.value = false
    }
  }

  async function remove(id: string) {
    try {
      await productApi.remove(id)
      toast.success('Berhasil', 'Produk telah dihapus.')
      await load()
    } catch {
      toast.danger('Gagal menghapus', 'Tidak bisa menghapus produk.')
    }
  }

  function goToPage(p: number) {
    page.value = p
  }

  watch([page, search, category], () => load())
  onMounted(load)

  return {
    loading,
    items,
    total,
    page,
    pageSize,
    totalPages,
    search,
    category,
    load,
    remove,
    goToPage,
  }
}
