<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

import AppCard from '@/shared/components/ui/AppCard.vue'
import AppButton from '@/shared/components/ui/AppButton.vue'
import AppIcon from '@/shared/components/AppIcon.vue'
import KpiCard from '../components/KpiCard.vue'
import RecentTransactionsTable from '../components/RecentTransactionsTable.vue'
import { useDashboardViewModel } from '../viewmodels/useDashboardViewModel'
import { useBranchStore } from '@/shared/stores/branch.store'

// Heavy chart loaded lazily so it never blocks first paint of the dashboard.
const SalesChart = defineAsyncComponent({
  loader: () => import('../components/SalesChart.vue'),
  loadingComponent: {
    template: '<div class="skeleton h-56 w-full rounded-lg" />',
  },
  delay: 80,
})

const branch = useBranchStore()
const { loading, kpis, series, recent, reload } = useDashboardViewModel()
</script>

<template>
  <div class="flex flex-col gap-5">
    <!-- Hero -->
    <header class="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
      <div>
        <p class="text-label uppercase tracking-wide text-text-tertiary">Dashboard</p>
        <h1 class="text-h1">Halo, mari mulai hari yang produktif</h1>
        <p class="mt-1 text-body text-text-secondary">
          Ringkasan operasional cabang
          <span class="font-medium text-text-primary">{{ branch.active.name }}</span>
        </p>
      </div>
      <div class="flex items-center gap-2">
        <AppButton variant="secondary" size="sm" @click="reload">
          <template #leading><AppIcon name="arrows" :size="14" /></template>
          Refresh
        </AppButton>
        <AppButton variant="primary" size="sm">
          <template #leading><AppIcon name="plus" :size="14" /></template>
          Buka kasir
        </AppButton>
      </div>
    </header>

    <!-- KPI grid -->
    <section
      class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      aria-label="Indikator utama"
    >
      <template v-if="loading">
        <KpiCard v-for="n in 4" :key="n" loading />
      </template>
      <template v-else>
        <KpiCard v-for="k in kpis" :key="k.id" :kpi="k" />
      </template>
    </section>

    <!-- Chart + side widget -->
    <section class="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <AppCard padded class="xl:col-span-2">
        <SalesChart :data="series" />
      </AppCard>

      <AppCard padded>
        <h3 class="text-h3">Aksi cepat</h3>
        <p class="mt-1 text-caption text-text-secondary">Lompat ke modul yang sering dipakai.</p>
        <ul class="mt-4 grid grid-cols-2 gap-3">
          <li
            v-for="(q, i) in [
              { icon: 'pos', label: 'Kasir', to: '/pos' },
              { icon: 'box', label: 'Produk', to: '/products' },
              { icon: 'archive', label: 'Inventory', to: '/inventory' },
              { icon: 'chart', label: 'Laporan', to: '/laporan' },
            ]"
            :key="i"
          >
            <RouterLink
              :to="q.to"
              class="flex flex-col items-start gap-2 rounded-lg border border-border bg-surface-2 p-4 transition-base hover:-translate-y-0.5 hover:shadow-md focus-ring"
            >
              <span
                class="flex h-9 w-9 items-center justify-center rounded-md bg-primary-subtle text-primary"
              >
                <AppIcon :name="q.icon" :size="18" />
              </span>
              <span class="text-button">{{ q.label }}</span>
            </RouterLink>
          </li>
        </ul>
      </AppCard>
    </section>

    <!-- Recent transactions -->
    <section>
      <RecentTransactionsTable :rows="recent" :loading="loading" />
    </section>
  </div>
</template>
