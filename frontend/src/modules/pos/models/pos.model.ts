export interface PosProduct {
  id: string
  sku: string
  name: string
  price: number
  category: string
  stock: number
}

export interface CartItem extends PosProduct {
  qty: number
  discount: number
}

export interface CartTotals {
  subtotal: number
  discount: number
  tax: number
  total: number
  itemCount: number
}
