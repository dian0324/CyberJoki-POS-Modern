export type ProductStatus = 'active' | 'inactive' | 'discontinued'

export interface Product {
  id: string
  sku: string
  barcode: string | null
  name: string
  description: string | null
  category: string
  unit: string
  buy_price: number
  sell_price: number
  stock: number
  min_stock: number
  status: ProductStatus
  is_pos_visible: boolean
  created_at: string
  updated_at: string
}

export interface ProductCreatePayload {
  sku: string
  barcode?: string | null
  name: string
  description?: string | null
  category?: string
  unit?: string
  buy_price?: number
  sell_price?: number
  stock?: number
  min_stock?: number
  status?: ProductStatus
  is_pos_visible?: boolean
}

export interface ProductUpdatePayload {
  sku?: string
  barcode?: string | null
  name?: string
  description?: string | null
  category?: string
  unit?: string
  buy_price?: number
  sell_price?: number
  stock?: number
  min_stock?: number
  status?: ProductStatus
  is_pos_visible?: boolean
}

export interface ProductPage {
  items: Product[]
  total: number
  page: number
  page_size: number
}
