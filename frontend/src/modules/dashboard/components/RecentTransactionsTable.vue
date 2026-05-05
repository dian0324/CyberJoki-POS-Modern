<script setup lang="ts">
import AppBadge from '@/shared/components/ui/AppBadge.vue'
import AppSkeleton from '@/shared/components/ui/AppSkeleton.vue'
import { formatIDR } from '@/shared/utils/formatters'
import type { RecentTransaction } from '../models/dashboard.model'

defineProps<{
  rows: RecentTransaction[]
  loading?: boolean
}>()

const statusVariant: Record<
  RecentTransaction['status'],
  'success' | 'warning' | 'danger' | 'neutral'
> = {
  paid: 'success',
  pending: 'warning',
  refunded: 'danger',
  void: 'neutral',
}

const methodLabel: Record<RecentTransaction['paymentMethod'], string> = {
  cash: 'Tunai',
  qris: 'QRIS',
  card: 'Kartu',
  edc: 'EDC',
  transfer: 'Transfer',
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
}
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-border bg-surface">
    <header class="flex items-center justify-between p-5">
      <div>
        <h3 class="text-h3">Transaksi terbaru</h3>
        <p class="text-caption text-text-secondary">5 transaksi terakhir di cabang aktif.</p>
      </div>
    </header>

    <!-- Desktop table -->
    <div class="hidden md:block">
      <table class="w-full">
        <thead class="bg-surface-2 text-label uppercase tracking-wide text-text-tertiary">
          <tr>
            <th class="px-5 py-2 text-left">No.</th>
            <th class="px-5 py-2 text-left">Pelanggan</th>
            <th class="px-5 py-2 text-left">Metode</th>
            <th class="px-5 py-2 text-right">Total</th>
            <th class="px-5 py-2 text-left">Status</th>
            <th class="px-5 py-2 text-right">Waktu</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border text-body">
          <template v-if="loading">
            <tr v-for="n in 5" :key="n">
              <td class="px-5 py-3"><AppSkeleton width="120px" /></td>
              <td class="px-5 py-3"><AppSkeleton width="140px" /></td>
              <td class="px-5 py-3"><AppSkeleton width="60px" /></td>
              <td class="px-5 py-3 text-right"><AppSkeleton width="80px" /></td>
              <td class="px-5 py-3"><AppSkeleton width="60px" /></td>
              <td class="px-5 py-3 text-right"><AppSkeleton width="60px" /></td>
            </tr>
          </template>
          <template v-else>
            <tr v-for="r in rows" :key="r.id" class="hover:bg-surface-2">
              <td class="px-5 py-3 font-mono text-caption text-text-secondary">{{ r.ref }}</td>
              <td class="px-5 py-3 text-text-primary">{{ r.customer }}</td>
              <td class="px-5 py-3 text-text-secondary">{{ methodLabel[r.paymentMethod] }}</td>
              <td class="px-5 py-3 text-right font-medium text-text-primary">
                {{ formatIDR(r.total) }}
              </td>
              <td class="px-5 py-3">
                <AppBadge :variant="statusVariant[r.status]" dot>{{ r.status }}</AppBadge>
              </td>
              <td class="px-5 py-3 text-right text-text-secondary">
                {{ formatTime(r.createdAt) }}
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <!-- Mobile card list -->
    <ul class="md:hidden divide-y divide-border">
      <template v-if="loading">
        <li v-for="n in 4" :key="n" class="p-4">
          <AppSkeleton width="60%" height="0.875rem" />
          <div class="mt-2"><AppSkeleton width="40%" height="1.25rem" /></div>
        </li>
      </template>
      <template v-else>
        <li v-for="r in rows" :key="r.id" class="p-4">
          <div class="flex items-center justify-between gap-2">
            <p class="text-button text-text-primary">{{ r.customer }}</p>
            <AppBadge :variant="statusVariant[r.status]" dot>{{ r.status }}</AppBadge>
          </div>
          <p class="mt-1 font-mono text-caption text-text-tertiary">{{ r.ref }}</p>
          <div class="mt-2 flex items-center justify-between text-caption">
            <span class="text-text-secondary">{{ methodLabel[r.paymentMethod] }}</span>
            <span class="font-medium text-text-primary">{{ formatIDR(r.total) }}</span>
          </div>
        </li>
      </template>
    </ul>
  </div>
</template>
