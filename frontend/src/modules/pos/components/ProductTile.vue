<script setup lang="ts">
import AppBadge from '@/shared/components/ui/AppBadge.vue'
import { formatIDR } from '@/shared/utils/formatters'

import type { PosProduct } from '../models/pos.model'

defineProps<{ product: PosProduct }>()
defineEmits<{ (e: 'add', product: PosProduct): void }>()
</script>

<template>
  <button
    type="button"
    class="group flex h-full flex-col items-stretch overflow-hidden rounded-xl border border-border bg-surface text-left transition-base hover:-translate-y-0.5 hover:shadow-md focus-ring disabled:opacity-50 disabled:cursor-not-allowed"
    :disabled="product.stock <= 0"
    :aria-label="`Tambahkan ${product.name} ke keranjang`"
    @click="$emit('add', product)"
  >
    <div
      class="flex h-24 items-center justify-center bg-gradient-to-br from-primary-subtle to-info-subtle"
    >
      <span class="text-h2 text-primary opacity-80">{{ product.name.slice(0, 1) }}</span>
    </div>
    <div class="flex flex-1 flex-col gap-1.5 p-3">
      <p class="text-button text-text-primary line-clamp-2 leading-tight">{{ product.name }}</p>
      <p class="font-mono text-caption text-text-tertiary">{{ product.sku }}</p>
      <div class="mt-auto flex items-center justify-between gap-2">
        <span class="text-button font-semibold text-primary">{{ formatIDR(product.price) }}</span>
        <AppBadge
          size="sm"
          :variant="product.stock <= 0 ? 'danger' : product.stock < 10 ? 'warning' : 'neutral'"
        >
          Stok {{ product.stock }}
        </AppBadge>
      </div>
    </div>
  </button>
</template>
