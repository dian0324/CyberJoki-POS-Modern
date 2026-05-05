const idr = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

const number = new Intl.NumberFormat('id-ID')

export const formatIDR = (value: number) => idr.format(value)
export const formatNumber = (value: number) => number.format(value)
export const formatPercent = (value: number, fractionDigits = 1) =>
  `${value.toLocaleString('id-ID', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })}%`
