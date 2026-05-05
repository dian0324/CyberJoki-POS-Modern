import { http } from '@/shared/api/httpClient'

import type { KpiSnapshot, RecentTransaction, SalesSeriesPoint } from '../models/dashboard.model'

const sampleKpis: KpiSnapshot[] = [
  {
    id: 'sales-today',
    label: 'Penjualan hari ini',
    value: 14_280_000,
    delta: 12.4,
    intent: 'primary',
    format: 'currency',
  },
  {
    id: 'transactions',
    label: 'Transaksi',
    value: 312,
    delta: 4.7,
    intent: 'info',
    format: 'number',
  },
  {
    id: 'gross-margin',
    label: 'Gross margin',
    value: 38.6,
    delta: 1.2,
    intent: 'success',
    format: 'percent',
  },
  {
    id: 'low-stock',
    label: 'Stok menipis',
    value: 9,
    delta: -2,
    intent: 'warning',
    format: 'number',
  },
]

const sampleSeries: SalesSeriesPoint[] = Array.from({ length: 14 }, (_, i) => {
  const date = new Date()
  date.setDate(date.getDate() - (13 - i))
  return {
    date: date.toISOString().slice(0, 10),
    total: 6_000_000 + Math.round(Math.sin(i) * 2_500_000) + i * 280_000,
    transactions: 80 + Math.round(Math.cos(i) * 30) + i * 6,
  }
})

const sampleTransactions: RecentTransaction[] = [
  {
    id: 'tx-1',
    ref: 'TRX-20251205-001',
    customer: 'Rina Sari',
    total: 245_000,
    paymentMethod: 'qris',
    status: 'paid',
    createdAt: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
  },
  {
    id: 'tx-2',
    ref: 'TRX-20251205-002',
    customer: 'Walk-in',
    total: 88_500,
    paymentMethod: 'cash',
    status: 'paid',
    createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
  },
  {
    id: 'tx-3',
    ref: 'TRX-20251205-003',
    customer: 'PT Maju Jaya',
    total: 1_240_000,
    paymentMethod: 'transfer',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 27).toISOString(),
  },
  {
    id: 'tx-4',
    ref: 'TRX-20251204-098',
    customer: 'Bayu',
    total: 312_500,
    paymentMethod: 'card',
    status: 'refunded',
    createdAt: new Date(Date.now() - 1000 * 60 * 48).toISOString(),
  },
  {
    id: 'tx-5',
    ref: 'TRX-20251204-097',
    customer: 'Walk-in',
    total: 65_000,
    paymentMethod: 'cash',
    status: 'paid',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
]

export const dashboardApi = {
  /**
   * GET /dashboard/summary — fetches KPI snapshot, sales series, and recent
   * transactions in one call. PR #1 ships a sample-data fallback so the
   * dashboard renders immediately while the backend is being wired.
   */
  async summary(): Promise<{
    kpis: KpiSnapshot[]
    series: SalesSeriesPoint[]
    recent: RecentTransaction[]
  }> {
    try {
      const { data } = await http.get('/dashboard/summary')
      return data
    } catch {
      // Simulated latency for skeleton loaders.
      await new Promise((r) => setTimeout(r, 280))
      return { kpis: sampleKpis, series: sampleSeries, recent: sampleTransactions }
    }
  },
}
