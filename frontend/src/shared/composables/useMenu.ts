import { computed } from 'vue'
import type { RouteRecordRaw } from 'vue-router'

import { routes } from '@/app/router'

export interface MenuMeta {
  icon?: string
  label: string
  group?: string
  order?: number
  permission?: string
}

export interface MenuItem extends MenuMeta {
  path: string
  name?: string
}

export interface MenuGroup {
  key: string
  label: string
  order: number
  items: MenuItem[]
}

const groupLabels: Record<string, { label: string; order: number }> = {
  main: { label: 'Utama', order: 0 },
  operasional: { label: 'Operasional', order: 1 },
  pembelian: { label: 'Pembelian', order: 2 },
  pelanggan: { label: 'Pelanggan', order: 3 },
  layanan: { label: 'Layanan', order: 4 },
  keuangan: { label: 'Keuangan', order: 5 },
  organisasi: { label: 'Organisasi', order: 6 },
  sistem: { label: 'Sistem', order: 7 },
}

function flattenMenu(rs: readonly RouteRecordRaw[], parentPath = ''): MenuItem[] {
  const acc: MenuItem[] = []
  for (const r of rs) {
    const fullPath = [parentPath.replace(/\/$/, ''), r.path.replace(/^\//, '')]
      .filter(Boolean)
      .join('/')
    const meta = r.meta as { menu?: MenuMeta } | undefined
    if (meta?.menu) {
      acc.push({ ...meta.menu, path: '/' + fullPath, name: r.name as string | undefined })
    }
    if (r.children) acc.push(...flattenMenu(r.children, '/' + fullPath))
  }
  return acc
}

export function useMenu() {
  const items = computed(() => flattenMenu(routes))

  const groups = computed<MenuGroup[]>(() => {
    const byKey = new Map<string, MenuGroup>()
    for (const item of items.value) {
      const key = item.group ?? 'main'
      const meta = groupLabels[key] ?? { label: key, order: 99 }
      if (!byKey.has(key)) {
        byKey.set(key, { key, label: meta.label, order: meta.order, items: [] })
      }
      byKey.get(key)!.items.push(item)
    }
    return [...byKey.values()]
      .map((g) => ({
        ...g,
        items: g.items.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
      }))
      .sort((a, b) => a.order - b.order)
  })

  return { items, groups }
}
