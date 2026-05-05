<script setup lang="ts">
import { computed } from 'vue'

import AppCard from '@/shared/components/ui/AppCard.vue'
import AppBadge from '@/shared/components/ui/AppBadge.vue'
import AppSkeleton from '@/shared/components/ui/AppSkeleton.vue'
import { formatIDR, formatNumber, formatPercent } from '@/shared/utils/formatters'
import type { KpiSnapshot } from '../models/dashboard.model'

const props = defineProps<{
  kpi?: KpiSnapshot
  loading?: boolean
}>()

const formatted = computed(() => {
  if (!props.kpi) return '—'
  switch (props.kpi.format) {
    case 'currency':
      return formatIDR(props.kpi.value)
    case 'percent':
      return formatPercent(props.kpi.value)
    default:
      return formatNumber(props.kpi.value)
  }
})

const intentClass = computed(() => {
  if (!props.kpi) return 'bg-muted text-muted-fg'
  switch (props.kpi.intent) {
    case 'success':
      return 'bg-success-subtle text-success'
    case 'warning':
      return 'bg-warning-subtle text-warning'
    case 'info':
      return 'bg-info-subtle text-info'
    default:
      return 'bg-primary-subtle text-primary'
  }
})

const deltaUp = computed(() => (props.kpi?.delta ?? 0) >= 0)
</script>

<template>
  <AppCard padded>
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0 flex-1">
        <p class="text-label uppercase tracking-wide text-text-tertiary">
          <template v-if="loading">
            <AppSkeleton width="60%" height="0.75rem" />
          </template>
          <template v-else>{{ kpi?.label }}</template>
        </p>
        <p class="mt-2 text-h2 text-text-primary">
          <template v-if="loading">
            <AppSkeleton width="65%" height="1.75rem" />
          </template>
          <template v-else>{{ formatted }}</template>
        </p>
      </div>
      <span
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
        :class="intentClass"
        aria-hidden="true"
      >
        <span class="text-button">
          {{ kpi?.format === 'percent' ? '%' : kpi?.format === 'currency' ? 'Rp' : '#' }}
        </span>
      </span>
    </div>

    <div class="mt-4 flex items-center gap-2">
      <AppBadge v-if="!loading" :variant="deltaUp ? 'success' : 'danger'" dot size="sm">
        {{ deltaUp ? '+' : '' }}{{ kpi?.delta }}%
      </AppBadge>
      <p v-if="!loading" class="text-caption text-text-tertiary">vs. periode sebelumnya</p>
      <AppSkeleton v-if="loading" width="40%" height="0.875rem" />
    </div>
  </AppCard>
</template>
