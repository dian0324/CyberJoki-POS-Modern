<script setup lang="ts">
/**
 * Pure-SVG sparkline chart. We deliberately avoid pulling in a chart library
 * for PR #1 to keep the bundle small. The Reports / Analytics PR will swap
 * this out for a lazy-loaded ECharts wrapper.
 */
import { computed } from 'vue'

import { formatIDR } from '@/shared/utils/formatters'
import type { SalesSeriesPoint } from '../models/dashboard.model'

const props = defineProps<{
  data: SalesSeriesPoint[]
}>()

const W = 600
const H = 220
const PADDING = { top: 16, right: 16, bottom: 28, left: 16 }

const points = computed(() => {
  if (!props.data.length) return ''
  const xs = props.data.map((_, i) => i)
  const ys = props.data.map((p) => p.total)
  const min = Math.min(...ys)
  const max = Math.max(...ys)
  const xRange = (W - PADDING.left - PADDING.right) / Math.max(xs.length - 1, 1)
  const yRange = max - min || 1
  return xs
    .map((x, i) => {
      const px = PADDING.left + x * xRange
      const py = PADDING.top + (1 - (ys[i]! - min) / yRange) * (H - PADDING.top - PADDING.bottom)
      return `${px},${py}`
    })
    .join(' ')
})

const areaPath = computed(() => {
  if (!points.value) return ''
  const baseY = H - PADDING.bottom
  const first = points.value.split(' ')[0]?.split(',')[0]
  const last = points.value.split(' ').slice(-1)[0]?.split(',')[0]
  return `M ${first},${baseY} L ${points.value.split(' ').join(' L ')} L ${last},${baseY} Z`
})

const total = computed(() => props.data.reduce((s, p) => s + p.total, 0))
const txCount = computed(() => props.data.reduce((s, p) => s + p.transactions, 0))
</script>

<template>
  <div>
    <header class="flex items-end justify-between">
      <div>
        <p class="text-label uppercase tracking-wide text-text-tertiary">14 hari terakhir</p>
        <p class="mt-1 text-h2 text-text-primary">{{ formatIDR(total) }}</p>
        <p class="text-caption text-text-tertiary">{{ txCount }} transaksi</p>
      </div>
      <div class="hidden sm:flex items-center gap-2">
        <span class="inline-flex h-2 w-2 rounded-full bg-primary" />
        <span class="text-caption text-text-secondary">Penjualan harian</span>
      </div>
    </header>

    <svg
      :viewBox="`0 0 ${W} ${H}`"
      class="mt-4 h-56 w-full"
      role="img"
      aria-label="Grafik penjualan 14 hari terakhir"
    >
      <defs>
        <linearGradient id="sales-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgb(var(--color-primary))" stop-opacity="0.35" />
          <stop offset="100%" stop-color="rgb(var(--color-primary))" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path :d="areaPath" fill="url(#sales-area)" />
      <polyline
        :points="points"
        fill="none"
        stroke="rgb(var(--color-primary))"
        stroke-width="2.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </div>
</template>
