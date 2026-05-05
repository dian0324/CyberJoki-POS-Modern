<script setup lang="ts">
import AppIcon from '@/shared/components/AppIcon.vue'
import AppSkeleton from '@/shared/components/ui/AppSkeleton.vue'
import AppBadge from '@/shared/components/ui/AppBadge.vue'
import CartPanel from '../components/CartPanel.vue'
import ProductTile from '../components/ProductTile.vue'
import { usePosViewModel } from '../viewmodels/usePosViewModel'

const {
  categories,
  activeCategory,
  search,
  loading,
  cart,
  totals,
  filteredProducts,
  add,
  increment,
  decrement,
  remove,
  clear,
  checkout,
} = usePosViewModel()
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px]">
    <!-- Product browser -->
    <section class="flex min-w-0 flex-col gap-4">
      <header class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="text-h1">Kasir</h1>
          <p class="text-body text-text-secondary">
            Pilih produk dengan cepat — gunakan kategori atau cari berdasarkan nama / SKU.
          </p>
        </div>
        <div class="flex items-center gap-2">
          <AppBadge variant="primary" dot>Online</AppBadge>
          <AppBadge variant="success">Shift aktif</AppBadge>
        </div>
      </header>

      <!-- Search + categories -->
      <div class="flex flex-col gap-3">
        <label class="relative block">
          <AppIcon
            name="search"
            :size="18"
            class="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary"
          />
          <input
            v-model="search"
            type="search"
            class="h-11 w-full rounded-md border border-border bg-surface pl-10 pr-4 text-body focus:border-primary focus-ring"
            placeholder="Cari produk berdasarkan nama atau SKU…"
            aria-label="Cari produk"
          />
        </label>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="c in categories"
            :key="c"
            type="button"
            class="rounded-full px-3 py-1.5 text-caption transition-fast focus-ring"
            :class="
              activeCategory === c
                ? 'bg-primary text-primary-fg shadow-sm'
                : 'bg-surface text-text-secondary border border-border hover:bg-surface-2'
            "
            @click="activeCategory = c"
          >
            {{ c }}
          </button>
        </div>
      </div>

      <!-- Product grid -->
      <div v-if="loading" class="grid gap-3 grid-cols-pos" aria-label="Memuat produk">
        <AppSkeleton v-for="n in 12" :key="n" height="180px" />
      </div>
      <div v-else-if="filteredProducts.length" class="grid gap-3 grid-cols-pos">
        <ProductTile v-for="p in filteredProducts" :key="p.id" :product="p" @add="add" />
      </div>
      <div
        v-else
        class="rounded-xl border border-dashed border-border bg-surface p-10 text-center text-body text-text-secondary"
      >
        Produk tidak ditemukan untuk pencarian ini.
      </div>
    </section>

    <!-- Cart panel: sticky on desktop, normal on mobile/tablet -->
    <div
      class="lg:sticky lg:top-[calc(var(--layout-topbar-height)+1rem)] lg:h-[calc(100dvh-var(--layout-topbar-height)-2rem)]"
    >
      <CartPanel
        :items="cart.items"
        :totals="totals"
        @inc="increment"
        @dec="decrement"
        @remove="remove"
        @clear="clear"
        @checkout="checkout"
      />
    </div>
  </div>
</template>
