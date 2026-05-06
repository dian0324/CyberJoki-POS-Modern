<script setup lang="ts">
import { useRouter } from 'vue-router'

import AppBadge from '@/shared/components/ui/AppBadge.vue'
import AppBreadcrumb from '@/shared/components/ui/AppBreadcrumb.vue'
import AppButton from '@/shared/components/ui/AppButton.vue'
import AppCard from '@/shared/components/ui/AppCard.vue'
import AppEmptyState from '@/shared/components/ui/AppEmptyState.vue'
import AppInput from '@/shared/components/ui/AppInput.vue'
import AppSpinner from '@/shared/components/ui/AppSpinner.vue'

import { useProductListViewModel } from '../viewmodels/useProductListViewModel'

const router = useRouter()
const { loading, items, total, page, totalPages, search, remove, goToPage } =
  useProductListViewModel()

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value)
}

function statusIntent(status: string): 'success' | 'warning' | 'danger' {
  if (status === 'active') return 'success'
  if (status === 'inactive') return 'warning'
  return 'danger'
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center justify-between md:hidden">
      <AppBreadcrumb />
    </div>

    <header class="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-h1">Produk</h1>
        <p class="text-body text-text-secondary">Kelola daftar produk toko Anda.</p>
      </div>
      <AppButton variant="primary" @click="router.push({ name: 'product-create' })">
        + Tambah Produk
      </AppButton>
    </header>

    <AppCard padded>
      <div class="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <AppInput
          v-model="search"
          placeholder="Cari produk (nama / SKU)..."
          class="sm:max-w-xs"
        />
        <span class="text-small text-text-secondary">{{ total }} produk</span>
      </div>

      <div v-if="loading" class="flex justify-center py-12">
        <AppSpinner size="lg" />
      </div>

      <AppEmptyState
        v-else-if="items.length === 0"
        icon="box"
        title="Belum ada produk"
        description="Tambahkan produk pertama Anda dengan tombol di atas."
      />

      <div v-else class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead>
            <tr class="border-b border-border text-text-secondary">
              <th class="px-3 py-2 font-medium">SKU</th>
              <th class="px-3 py-2 font-medium">Nama</th>
              <th class="px-3 py-2 font-medium">Kategori</th>
              <th class="px-3 py-2 font-medium text-right">Harga Jual</th>
              <th class="px-3 py-2 font-medium text-right">Stok</th>
              <th class="px-3 py-2 font-medium">Status</th>
              <th class="px-3 py-2 font-medium text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="product in items"
              :key="product.id"
              class="border-b border-border last:border-0 hover:bg-surface-hover transition-colors"
            >
              <td class="px-3 py-2 font-mono text-xs">{{ product.sku }}</td>
              <td class="px-3 py-2 font-medium">{{ product.name }}</td>
              <td class="px-3 py-2">{{ product.category }}</td>
              <td class="px-3 py-2 text-right">{{ formatCurrency(product.sell_price) }}</td>
              <td class="px-3 py-2 text-right">
                <span :class="product.stock <= product.min_stock ? 'text-danger' : ''">
                  {{ product.stock }}
                </span>
              </td>
              <td class="px-3 py-2">
                <AppBadge :variant="statusIntent(product.status)">
                  {{ product.status }}
                </AppBadge>
              </td>
              <td class="px-3 py-2 text-center">
                <div class="inline-flex gap-1">
                  <AppButton
                    variant="ghost"
                    size="xs"
                    @click="router.push({ name: 'product-edit', params: { id: product.id } })"
                  >
                    Edit
                  </AppButton>
                  <AppButton variant="ghost" size="xs" @click="remove(product.id)">
                    Hapus
                  </AppButton>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        v-if="totalPages > 1"
        class="mt-4 flex items-center justify-center gap-2"
      >
        <AppButton
          variant="outline"
          size="xs"
          :disabled="page <= 1"
          @click="goToPage(page - 1)"
        >
          Prev
        </AppButton>
        <span class="text-small text-text-secondary">
          Halaman {{ page }} dari {{ totalPages }}
        </span>
        <AppButton
          variant="outline"
          size="xs"
          :disabled="page >= totalPages"
          @click="goToPage(page + 1)"
        >
          Next
        </AppButton>
      </div>
    </AppCard>
  </div>
</template>
