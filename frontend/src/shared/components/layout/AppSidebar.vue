<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'

import AppIcon from '@/shared/components/AppIcon.vue'
import { useMenu } from '@/shared/composables/useMenu'
import { useUiStore } from '@/shared/stores/ui.store'
import { useBranchStore } from '@/shared/stores/branch.store'
import { cn } from '@/shared/utils/cn'

const ui = useUiStore()
const branch = useBranchStore()
const { sidebarCollapsed } = storeToRefs(ui)

const { groups } = useMenu()
const search = ref('')

const filteredGroups = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return groups.value
  return groups.value
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => i.label.toLowerCase().includes(q)),
    }))
    .filter((g) => g.items.length > 0)
})
</script>

<template>
  <aside
    :class="
      cn(
        'fixed inset-y-0 left-0 z-30 flex flex-col border-r border-border bg-surface transition-base',
        sidebarCollapsed
          ? 'w-[var(--layout-sidebar-collapsed)]'
          : 'w-[var(--layout-sidebar-width)]',
      )
    "
    aria-label="Navigasi utama"
  >
    <!-- Brand -->
    <div
      class="flex h-[var(--layout-topbar-height)] items-center gap-2.5 border-b border-border px-4"
    >
      <span
        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-fg font-bold"
        aria-hidden="true"
        >CJ</span
      >
      <span v-if="!sidebarCollapsed" class="flex flex-col leading-tight">
        <span class="text-button text-text-primary">CyberJoki POS</span>
        <span class="text-caption text-text-tertiary">Modern</span>
      </span>
    </div>

    <!-- Branch indicator -->
    <div v-if="!sidebarCollapsed" class="m-3 rounded-lg border border-border bg-surface-2 p-3">
      <p class="text-label uppercase tracking-wide text-text-tertiary">Cabang aktif</p>
      <p class="mt-1 text-button text-text-primary">{{ branch.active.name }}</p>
      <p class="text-caption text-text-tertiary">Kode: {{ branch.active.code }}</p>
    </div>

    <!-- Search -->
    <div v-if="!sidebarCollapsed" class="px-3 pb-2">
      <label class="relative block">
        <AppIcon
          name="search"
          :size="16"
          class="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary"
        />
        <input
          v-model="search"
          type="search"
          placeholder="Cari menu…"
          class="h-9 w-full rounded-md border border-border bg-bg pl-9 pr-3 text-caption text-text-primary placeholder:text-text-tertiary focus:border-primary focus-ring"
          aria-label="Cari menu"
        />
      </label>
    </div>

    <!-- Menu -->
    <nav class="flex-1 overflow-y-auto scrollbar-thin px-2 pb-3">
      <div v-for="g in filteredGroups" :key="g.key" class="mt-3">
        <p
          v-if="!sidebarCollapsed"
          class="px-3 pb-1 text-label uppercase tracking-wide text-text-tertiary"
        >
          {{ g.label }}
        </p>
        <ul class="flex flex-col gap-0.5">
          <li v-for="i in g.items" :key="i.path">
            <RouterLink
              :to="i.path"
              :title="sidebarCollapsed ? i.label : undefined"
              :class="
                cn(
                  'group flex items-center gap-3 rounded-md px-3 py-2 text-button text-text-secondary hover:bg-surface-2 hover:text-text-primary transition-fast focus-ring',
                  sidebarCollapsed && 'justify-center px-2',
                )
              "
              active-class="!bg-primary !text-primary-fg shadow-sm hover:!bg-primary-hover"
            >
              <AppIcon :name="i.icon ?? 'help'" :size="18" />
              <span v-if="!sidebarCollapsed" class="truncate">{{ i.label }}</span>
            </RouterLink>
          </li>
        </ul>
      </div>
    </nav>

    <!-- Collapse toggle -->
    <button
      type="button"
      class="m-2 flex h-9 items-center justify-center gap-2 rounded-md border border-border bg-bg text-caption text-text-secondary hover:bg-surface-2 focus-ring"
      :aria-label="sidebarCollapsed ? 'Perluas sidebar' : 'Kecilkan sidebar'"
      @click="ui.toggleSidebar"
    >
      <AppIcon :name="sidebarCollapsed ? 'chevron-right' : 'chevron-left'" :size="16" />
      <span v-if="!sidebarCollapsed">Sembunyikan</span>
    </button>
  </aside>
</template>
