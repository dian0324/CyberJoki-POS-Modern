<script setup lang="ts">
import AppButton from '@/shared/components/ui/AppButton.vue'
import AppIcon from '@/shared/components/AppIcon.vue'
import AppEmptyState from '@/shared/components/ui/AppEmptyState.vue'
import { formatIDR } from '@/shared/utils/formatters'

import type { CartItem, CartTotals } from '../models/pos.model'

defineProps<{
  items: CartItem[]
  totals: CartTotals
}>()

defineEmits<{
  (e: 'inc', id: string): void
  (e: 'dec', id: string): void
  (e: 'remove', id: string): void
  (e: 'clear'): void
  (e: 'checkout'): void
}>()
</script>

<template>
  <aside
    class="flex h-full flex-col rounded-xl border border-border bg-surface shadow-sm"
    aria-label="Keranjang transaksi"
  >
    <header class="flex items-center justify-between border-b border-border px-4 py-3">
      <div>
        <p class="text-label uppercase tracking-wide text-text-tertiary">Keranjang</p>
        <p class="text-button text-text-primary">{{ totals.itemCount }} item</p>
      </div>
      <AppButton
        v-if="items.length"
        variant="ghost"
        size="xs"
        :aria-label="'Kosongkan keranjang'"
        @click="$emit('clear')"
      >
        <template #leading><AppIcon name="trash" :size="14" /></template>
        Kosongkan
      </AppButton>
    </header>

    <div class="flex-1 overflow-y-auto scrollbar-thin">
      <AppEmptyState
        v-if="!items.length"
        icon="cart"
        title="Keranjang kosong"
        description="Klik produk di kiri untuk menambahkan ke transaksi."
      />
      <ul v-else class="divide-y divide-border">
        <li v-for="i in items" :key="i.id" class="flex items-start gap-3 px-4 py-3">
          <div class="min-w-0 flex-1">
            <p class="truncate text-button text-text-primary">{{ i.name }}</p>
            <p class="font-mono text-caption text-text-tertiary">{{ i.sku }}</p>
            <p class="mt-1 text-caption text-text-secondary">
              {{ formatIDR(i.price) }} × {{ i.qty }}
            </p>
          </div>
          <div class="flex flex-col items-end gap-2">
            <p class="text-button font-semibold text-text-primary">
              {{ formatIDR(i.price * i.qty) }}
            </p>
            <div class="flex items-center gap-1.5">
              <button
                type="button"
                class="flex h-7 w-7 items-center justify-center rounded-md border border-border text-text-secondary hover:bg-surface-2 focus-ring"
                :aria-label="`Kurangi ${i.name}`"
                @click="$emit('dec', i.id)"
              >
                <AppIcon name="minus" :size="14" />
              </button>
              <span class="w-6 text-center text-button">{{ i.qty }}</span>
              <button
                type="button"
                class="flex h-7 w-7 items-center justify-center rounded-md border border-border text-text-secondary hover:bg-surface-2 focus-ring"
                :aria-label="`Tambah ${i.name}`"
                @click="$emit('inc', i.id)"
              >
                <AppIcon name="plus" :size="14" />
              </button>
              <button
                type="button"
                class="ml-1 flex h-7 w-7 items-center justify-center rounded-md text-text-tertiary hover:bg-danger-subtle hover:text-danger focus-ring"
                :aria-label="`Hapus ${i.name}`"
                @click="$emit('remove', i.id)"
              >
                <AppIcon name="trash" :size="14" />
              </button>
            </div>
          </div>
        </li>
      </ul>
    </div>

    <footer class="border-t border-border bg-surface-2 px-4 py-4">
      <dl class="space-y-1 text-body">
        <div class="flex justify-between text-text-secondary">
          <dt>Subtotal</dt>
          <dd>{{ formatIDR(totals.subtotal) }}</dd>
        </div>
        <div class="flex justify-between text-text-secondary">
          <dt>Diskon</dt>
          <dd>-{{ formatIDR(totals.discount) }}</dd>
        </div>
        <div class="flex justify-between text-text-secondary">
          <dt>Pajak (11%)</dt>
          <dd>{{ formatIDR(totals.tax) }}</dd>
        </div>
        <div class="mt-2 flex justify-between border-t border-border pt-2 text-h3">
          <dt>Total</dt>
          <dd class="text-primary">{{ formatIDR(totals.total) }}</dd>
        </div>
      </dl>

      <AppButton
        variant="primary"
        size="lg"
        block
        class="mt-4"
        :disabled="!items.length"
        @click="$emit('checkout')"
      >
        <template #leading><AppIcon name="bolt" :size="18" /></template>
        Bayar sekarang
      </AppButton>
    </footer>
  </aside>
</template>
