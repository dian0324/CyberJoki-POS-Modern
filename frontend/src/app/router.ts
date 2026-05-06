import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import { useAuthStore } from '@/shared/stores/auth.store'

const AppShellLayout = () => import('@/shared/layouts/AppShellLayout.vue')
const AuthLayout = () => import('@/shared/layouts/AuthLayout.vue')

/**
 * Menu metadata is colocated with routes so the sidebar can render itself
 * directly from the route tree.
 *
 * `meta.menu`:
 *   - icon       : icon name (rendered by AppIcon)
 *   - label      : Indonesian label shown in sidebar
 *   - group      : top-level menu grouping
 *   - order      : sort order within the group
 *   - permission : permission key (placeholder; full RBAC arrives in PR #6)
 *
 * `meta.layout`     : "shell" | "auth" | "blank"
 * `meta.breadcrumb` : breadcrumb label override (defaults to menu.label)
 */

const placeholder = () => import('@/shared/views/PlaceholderView.vue')

export const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: AuthLayout,
    children: [
      {
        path: '',
        name: 'login',
        component: () => import('@/modules/auth/views/LoginView.vue'),
        meta: { layout: 'auth', title: 'Masuk' },
      },
    ],
  },
  {
    path: '/',
    component: AppShellLayout,
    children: [
      {
        path: '',
        redirect: { name: 'dashboard' },
      },
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('@/modules/dashboard/views/DashboardView.vue'),
        meta: {
          menu: { icon: 'dashboard', label: 'Dashboard', group: 'main', order: 10 },
          breadcrumb: 'Dashboard',
        },
      },
      {
        path: 'pos',
        name: 'pos',
        component: () => import('@/modules/pos/views/PosView.vue'),
        meta: {
          menu: { icon: 'pos', label: 'POS / Kasir', group: 'main', order: 20 },
          breadcrumb: 'POS / Kasir',
        },
      },

      // --- Operasional ---
      {
        path: 'products',
        name: 'products',
        component: () => import('@/modules/products/views/ProductListView.vue'),
        meta: {
          menu: { icon: 'box', label: 'Produk', group: 'operasional', order: 10 },
          breadcrumb: 'Produk',
        },
      },
      {
        path: 'products/create',
        name: 'product-create',
        component: () => import('@/modules/products/views/ProductFormView.vue'),
        meta: { breadcrumb: 'Tambah Produk' },
      },
      {
        path: 'products/:id/edit',
        name: 'product-edit',
        component: () => import('@/modules/products/views/ProductFormView.vue'),
        meta: { breadcrumb: 'Edit Produk' },
      },
      {
        path: 'inventory',
        name: 'inventory',
        component: placeholder,
        meta: {
          menu: { icon: 'archive', label: 'Inventory', group: 'operasional', order: 20 },
          breadcrumb: 'Inventory',
        },
      },
      {
        path: 'transfer-stok',
        name: 'transfer-stok',
        component: placeholder,
        meta: {
          menu: { icon: 'arrows', label: 'Transfer Stok', group: 'operasional', order: 30 },
          breadcrumb: 'Transfer Stok',
        },
      },
      {
        path: 'stock-opname',
        name: 'stock-opname',
        component: placeholder,
        meta: {
          menu: { icon: 'clipboard', label: 'Stock Opname', group: 'operasional', order: 40 },
          breadcrumb: 'Stock Opname',
        },
      },

      // --- Pembelian ---
      {
        path: 'pembelian',
        name: 'pembelian',
        component: placeholder,
        meta: {
          menu: { icon: 'cart', label: 'Pembelian', group: 'pembelian', order: 10 },
          breadcrumb: 'Pembelian',
        },
      },
      {
        path: 'supplier',
        name: 'supplier',
        component: placeholder,
        meta: {
          menu: { icon: 'truck', label: 'Supplier', group: 'pembelian', order: 20 },
          breadcrumb: 'Supplier',
        },
      },

      // --- Pelanggan ---
      {
        path: 'pelanggan',
        name: 'pelanggan',
        component: placeholder,
        meta: {
          menu: { icon: 'users', label: 'Pelanggan', group: 'pelanggan', order: 10 },
          breadcrumb: 'Pelanggan',
        },
      },
      {
        path: 'loyalty',
        name: 'loyalty',
        component: placeholder,
        meta: {
          menu: { icon: 'star', label: 'Loyalty', group: 'pelanggan', order: 20 },
          breadcrumb: 'Loyalty',
        },
      },

      // --- Layanan ---
      {
        path: 'ppob',
        name: 'ppob',
        component: placeholder,
        meta: {
          menu: { icon: 'bolt', label: 'PPOB', group: 'layanan', order: 10 },
          breadcrumb: 'PPOB',
        },
      },

      // --- Keuangan ---
      {
        path: 'laporan',
        name: 'laporan',
        component: placeholder,
        meta: {
          menu: { icon: 'chart', label: 'Laporan', group: 'keuangan', order: 10 },
          breadcrumb: 'Laporan',
        },
      },
      {
        path: 'akuntansi',
        name: 'akuntansi',
        component: placeholder,
        meta: {
          menu: { icon: 'book', label: 'Akuntansi', group: 'keuangan', order: 20 },
          breadcrumb: 'Akuntansi',
        },
      },
      {
        path: 'expense',
        name: 'expense',
        component: placeholder,
        meta: {
          menu: { icon: 'wallet', label: 'Expense', group: 'keuangan', order: 30 },
          breadcrumb: 'Expense',
        },
      },

      // --- Organisasi ---
      {
        path: 'cabang',
        name: 'cabang',
        component: placeholder,
        meta: {
          menu: { icon: 'building', label: 'Cabang', group: 'organisasi', order: 10 },
          breadcrumb: 'Cabang',
        },
      },
      {
        path: 'user-role',
        name: 'user-role',
        component: placeholder,
        meta: {
          menu: { icon: 'shield', label: 'User & Role', group: 'organisasi', order: 20 },
          breadcrumb: 'User & Role',
        },
      },

      // --- Sistem ---
      {
        path: 'pengaturan',
        name: 'pengaturan',
        component: placeholder,
        meta: {
          menu: { icon: 'gear', label: 'Pengaturan', group: 'sistem', order: 10 },
          breadcrumb: 'Pengaturan',
        },
      },
      {
        path: 'support',
        name: 'support',
        component: placeholder,
        meta: {
          menu: { icon: 'help', label: 'Bantuan / Support', group: 'sistem', order: 20 },
          breadcrumb: 'Bantuan / Support',
        },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/shared/views/NotFoundView.vue'),
    meta: { layout: 'blank' },
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0, behavior: 'smooth' }),
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  const isPublic = to.meta.layout === 'auth' || to.name === 'not-found'
  if (!isPublic && !auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.name === 'login' && auth.isAuthenticated) {
    return { name: 'dashboard' }
  }
})

router.afterEach((to) => {
  const base = import.meta.env.VITE_APP_NAME || 'CyberJoki POS Modern'
  const title = (to.meta.title as string | undefined) || (to.meta.breadcrumb as string | undefined)
  document.title = title ? `${title} • ${base}` : base
})
