<script setup lang="ts">
import { useRouter } from 'vue-router'

import AppBreadcrumb from '@/shared/components/ui/AppBreadcrumb.vue'
import AppButton from '@/shared/components/ui/AppButton.vue'
import AppCard from '@/shared/components/ui/AppCard.vue'
import AppInput from '@/shared/components/ui/AppInput.vue'
import AppSpinner from '@/shared/components/ui/AppSpinner.vue'

import { useProductFormViewModel } from '../viewmodels/useProductFormViewModel'

const router = useRouter()
const { isEdit, loading, submitting, form, submit } = useProductFormViewModel()
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center justify-between md:hidden">
      <AppBreadcrumb />
    </div>

    <header class="flex flex-col gap-1">
      <h1 class="text-h1">{{ isEdit ? 'Edit Produk' : 'Tambah Produk' }}</h1>
      <p class="text-body text-text-secondary">
        {{ isEdit ? 'Perbarui informasi produk.' : 'Tambahkan produk baru ke inventaris.' }}
      </p>
    </header>

    <div v-if="loading" class="flex justify-center py-12">
      <AppSpinner size="lg" />
    </div>

    <form v-else class="flex flex-col gap-4" @submit.prevent="submit">
      <AppCard padded>
        <h2 class="text-h3 mb-4">Informasi Dasar</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <AppInput v-model="form.sku" label="SKU" placeholder="Contoh: SKU-001" required />
          <AppInput v-model="form.barcode" label="Barcode" placeholder="Opsional" />
          <AppInput
            v-model="form.name"
            label="Nama Produk"
            placeholder="Contoh: Kopi Luwak 100g"
            required
            class="sm:col-span-2"
          />
          <AppInput
            v-model="form.description"
            label="Deskripsi"
            placeholder="Deskripsi produk (opsional)"
            class="sm:col-span-2"
          />
          <AppInput v-model="form.category" label="Kategori" placeholder="Contoh: Minuman" />
          <AppInput v-model="form.unit" label="Satuan" placeholder="Contoh: pcs" />
        </div>
      </AppCard>

      <AppCard padded>
        <h2 class="text-h3 mb-4">Harga & Stok</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <AppInput
            v-model.number="form.buy_price"
            label="Harga Beli"
            type="number"
          />
          <AppInput
            v-model.number="form.sell_price"
            label="Harga Jual"
            type="number"
          />
          <AppInput v-model.number="form.stock" label="Stok" type="number" />
          <AppInput
            v-model.number="form.min_stock"
            label="Stok Minimum"
            type="number"
          />
        </div>
      </AppCard>

      <AppCard padded>
        <h2 class="text-h3 mb-4">Pengaturan</h2>
        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="text-label mb-1 block">Status</label>
            <select
              v-model="form.status"
              class="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="active">Aktif</option>
              <option value="inactive">Tidak Aktif</option>
              <option value="discontinued">Discontinued</option>
            </select>
          </div>
          <div class="flex items-center gap-2 pt-6">
            <input
              id="pos-visible"
              v-model="form.is_pos_visible"
              type="checkbox"
              class="h-4 w-4 rounded border-border text-primary focus:ring-primary"
            />
            <label for="pos-visible" class="text-sm text-text">Tampilkan di POS</label>
          </div>
        </div>
      </AppCard>

      <div class="flex gap-2 justify-end">
        <AppButton variant="outline" type="button" @click="router.push({ name: 'products' })">
          Batal
        </AppButton>
        <AppButton variant="primary" type="submit" :loading="submitting">
          {{ isEdit ? 'Simpan Perubahan' : 'Tambah Produk' }}
        </AppButton>
      </div>
    </form>
  </div>
</template>
