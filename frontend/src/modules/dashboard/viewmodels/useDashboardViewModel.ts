import { onMounted, ref } from 'vue'

import type { KpiSnapshot, RecentTransaction, SalesSeriesPoint } from '../models/dashboard.model'
import { dashboardApi } from '../services/dashboardApi'

export function useDashboardViewModel() {
  const loading = ref(true)
  const kpis = ref<KpiSnapshot[]>([])
  const series = ref<SalesSeriesPoint[]>([])
  const recent = ref<RecentTransaction[]>([])

  async function load() {
    loading.value = true
    try {
      const data = await dashboardApi.summary()
      kpis.value = data.kpis
      series.value = data.series
      recent.value = data.recent
    } finally {
      loading.value = false
    }
  }

  onMounted(load)

  return { loading, kpis, series, recent, reload: load }
}
