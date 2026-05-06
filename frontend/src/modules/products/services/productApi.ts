import { http } from '@/shared/api/httpClient'

import type {
  Product,
  ProductCreatePayload,
  ProductPage,
  ProductUpdatePayload,
} from '../models/product.model'

export interface ProductListParams {
  search?: string
  category?: string
  page?: number
  page_size?: number
}

export const productApi = {
  async list(params: ProductListParams = {}): Promise<ProductPage> {
    const { data } = await http.get<ProductPage>('/products', { params })
    return data
  },

  async get(id: string): Promise<Product> {
    const { data } = await http.get<Product>(`/products/${id}`)
    return data
  },

  async create(payload: ProductCreatePayload): Promise<Product> {
    const { data } = await http.post<Product>('/products', payload)
    return data
  },

  async update(id: string, payload: ProductUpdatePayload): Promise<Product> {
    const { data } = await http.put<Product>(`/products/${id}`, payload)
    return data
  },

  async remove(id: string): Promise<void> {
    await http.delete(`/products/${id}`)
  },
}
