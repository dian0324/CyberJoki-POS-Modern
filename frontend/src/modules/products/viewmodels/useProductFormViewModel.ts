import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useToastStore } from '@/shared/stores/toast.store'

import type { ProductCreatePayload } from '../models/product.model'
import { productApi } from '../services/productApi'

export function useProductFormViewModel() {
  const route = useRoute()
  const router = useRouter()
  const toast = useToastStore()

  const isEdit = ref(false)
  const loading = ref(false)
  const submitting = ref(false)
  const productId = ref('')

  const form = reactive<ProductCreatePayload>({
    sku: '',
    barcode: null,
    name: '',
    description: null,
    category: 'Umum',
    unit: 'pcs',
    buy_price: 0,
    sell_price: 0,
    stock: 0,
    min_stock: 0,
    status: 'active',
    is_pos_visible: true,
  })

  async function loadProduct() {
    const id = route.params.id as string | undefined
    if (!id) return
    isEdit.value = true
    productId.value = id
    loading.value = true
    try {
      const product = await productApi.get(id)
      form.sku = product.sku
      form.barcode = product.barcode
      form.name = product.name
      form.description = product.description
      form.category = product.category
      form.unit = product.unit
      form.buy_price = product.buy_price
      form.sell_price = product.sell_price
      form.stock = product.stock
      form.min_stock = product.min_stock
      form.status = product.status
      form.is_pos_visible = product.is_pos_visible
    } catch {
      toast.danger('Gagal memuat', 'Produk tidak ditemukan.')
      await router.push({ name: 'products' })
    } finally {
      loading.value = false
    }
  }

  async function submit() {
    submitting.value = true
    try {
      if (isEdit.value) {
        await productApi.update(productId.value, form)
        toast.success('Berhasil', 'Produk berhasil diperbarui.')
      } else {
        await productApi.create(form)
        toast.success('Berhasil', 'Produk berhasil ditambahkan.')
      }
      await router.push({ name: 'products' })
    } catch (err) {
      const detail =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Terjadi kesalahan saat menyimpan produk.'
      toast.danger('Gagal menyimpan', detail)
    } finally {
      submitting.value = false
    }
  }

  onMounted(loadProduct)

  return { isEdit, loading, submitting, form, submit }
}
