export interface KpiSnapshot {
  id: string
  label: string
  value: number
  delta: number
  unit?: string
  intent: 'primary' | 'success' | 'warning' | 'info'
  format: 'currency' | 'number' | 'percent'
}

export interface RecentTransaction {
  id: string
  ref: string
  customer: string
  total: number
  paymentMethod: 'cash' | 'qris' | 'card' | 'edc' | 'transfer'
  status: 'paid' | 'pending' | 'refunded' | 'void'
  createdAt: string
}

export interface SalesSeriesPoint {
  date: string
  total: number
  transactions: number
}
