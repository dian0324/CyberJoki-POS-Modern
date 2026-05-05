import { http } from '@/shared/api/httpClient'

import type { PosProduct } from '../models/pos.model'

const sampleCategories = ['Semua', 'Minuman', 'Makanan', 'Snack', 'Rokok', 'Sembako', 'Elektronik']

const sampleProducts: PosProduct[] = [
  {
    id: 'p-1',
    sku: 'BVG-001',
    name: 'Kopi Susu Gula Aren',
    price: 22_000,
    category: 'Minuman',
    stock: 38,
  },
  {
    id: 'p-2',
    sku: 'BVG-002',
    name: 'Es Teh Manis',
    price: 8_000,
    category: 'Minuman',
    stock: 120,
  },
  {
    id: 'p-3',
    sku: 'BVG-003',
    name: 'Air Mineral 600ml',
    price: 5_000,
    category: 'Minuman',
    stock: 250,
  },
  {
    id: 'p-4',
    sku: 'FOOD-001',
    name: 'Nasi Goreng Spesial',
    price: 32_000,
    category: 'Makanan',
    stock: 0,
  },
  { id: 'p-5', sku: 'FOOD-002', name: 'Mie Goreng', price: 25_000, category: 'Makanan', stock: 14 },
  { id: 'p-6', sku: 'FOOD-003', name: 'Ayam Bakar', price: 38_000, category: 'Makanan', stock: 9 },
  {
    id: 'p-7',
    sku: 'SNK-001',
    name: 'Keripik Singkong 80g',
    price: 9_500,
    category: 'Snack',
    stock: 45,
  },
  {
    id: 'p-8',
    sku: 'SNK-002',
    name: 'Coklat Bar 50g',
    price: 12_000,
    category: 'Snack',
    stock: 60,
  },
  {
    id: 'p-9',
    sku: 'RKK-001',
    name: 'Rokok Filter 12s',
    price: 26_000,
    category: 'Rokok',
    stock: 22,
  },
  {
    id: 'p-10',
    sku: 'SMK-001',
    name: 'Beras Premium 5kg',
    price: 78_500,
    category: 'Sembako',
    stock: 18,
  },
  {
    id: 'p-11',
    sku: 'SMK-002',
    name: 'Minyak Goreng 1L',
    price: 18_500,
    category: 'Sembako',
    stock: 30,
  },
  {
    id: 'p-12',
    sku: 'ELE-001',
    name: 'Charger USB-C',
    price: 65_000,
    category: 'Elektronik',
    stock: 7,
  },
]

export const posApi = {
  /** Loads available products for the cashier screen. */
  async products(): Promise<{ products: PosProduct[]; categories: string[] }> {
    try {
      const { data } = await http.get<{ products: PosProduct[]; categories: string[] }>(
        '/pos/products',
      )
      return data
    } catch {
      return { products: sampleProducts, categories: sampleCategories }
    }
  },
}
