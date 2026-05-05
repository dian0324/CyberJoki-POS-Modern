<script setup lang="ts">
import { storeToRefs } from 'pinia'

import AppIcon from '@/shared/components/AppIcon.vue'
import AppButton from '@/shared/components/ui/AppButton.vue'
import AppBreadcrumb from '@/shared/components/ui/AppBreadcrumb.vue'
import { useThemeStore } from '@/shared/stores/theme.store'
import { useUiStore } from '@/shared/stores/ui.store'
import { useBranchStore } from '@/shared/stores/branch.store'
import { useAuthStore } from '@/shared/stores/auth.store'

defineProps<{ isDesktop: boolean }>()

const ui = useUiStore()
const theme = useThemeStore()
const branch = useBranchStore()
const auth = useAuthStore()
const { resolved } = storeToRefs(theme)
const { navMode } = storeToRefs(ui)

function setNav(mode: 'vertical' | 'horizontal') {
  ui.setNavMode(mode)
}
</script>

<template>
  <header
    class="sticky top-0 z-20 flex h-[var(--layout-topbar-height)] items-center gap-3 border-b border-border bg-surface/85 backdrop-blur px-4 sm:px-6"
  >
    <!-- Mobile burger -->
    <button
      v-if="!isDesktop"
      type="button"
      class="-ml-2 rounded-md p-2 text-text-secondary hover:bg-surface-2 focus-ring"
      aria-label="Buka menu"
      @click="ui.openMobileNav"
    >
      <AppIcon name="menu" />
    </button>

    <!-- Breadcrumb -->
    <div class="hidden md:block">
      <AppBreadcrumb />
    </div>

    <div class="ml-auto flex items-center gap-2">
      <!-- Branch selector -->
      <div class="hidden lg:block">
        <label class="sr-only" for="branch-select">Pilih cabang</label>
        <select
          id="branch-select"
          :value="branch.activeId"
          class="h-9 rounded-md border border-border bg-surface px-3 text-caption text-text-primary focus:border-primary focus-ring"
          @change="(e) => branch.setActive((e.target as HTMLSelectElement).value)"
        >
          <option v-for="b in branch.branches" :key="b.id" :value="b.id">
            {{ b.code }} — {{ b.name }}
          </option>
        </select>
      </div>

      <!-- Nav mode toggle (desktop only) -->
      <div
        v-if="isDesktop"
        class="hidden xl:inline-flex items-center rounded-md border border-border bg-surface p-0.5"
        role="group"
        aria-label="Mode navigasi"
      >
        <button
          type="button"
          class="rounded px-2.5 py-1 text-caption transition-fast focus-ring"
          :class="navMode === 'vertical' ? 'bg-primary text-primary-fg' : 'text-text-secondary'"
          @click="setNav('vertical')"
        >
          Vertical
        </button>
        <button
          type="button"
          class="rounded px-2.5 py-1 text-caption transition-fast focus-ring"
          :class="navMode === 'horizontal' ? 'bg-primary text-primary-fg' : 'text-text-secondary'"
          @click="setNav('horizontal')"
        >
          Horizontal
        </button>
      </div>

      <!-- Theme toggle -->
      <AppButton
        variant="ghost"
        size="sm"
        icon-only
        :aria-label="resolved === 'dark' ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'"
        @click="theme.toggle"
      >
        <AppIcon :name="resolved === 'dark' ? 'sun' : 'moon'" :size="18" />
      </AppButton>

      <!-- Notifications stub -->
      <AppButton variant="ghost" size="sm" icon-only aria-label="Notifikasi">
        <AppIcon name="bell" :size="18" />
      </AppButton>

      <!-- User avatar -->
      <button
        type="button"
        class="flex items-center gap-2 rounded-md p-1 hover:bg-surface-2 focus-ring"
        aria-label="Menu pengguna"
      >
        <span
          class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-subtle text-primary text-button"
        >
          {{ (auth.user?.name?.[0] ?? 'A').toUpperCase() }}
        </span>
        <span class="hidden text-left sm:flex sm:flex-col sm:leading-tight">
          <span class="text-button text-text-primary">{{ auth.user?.name ?? 'Admin' }}</span>
          <span class="text-caption text-text-tertiary">{{ auth.user?.role ?? 'Owner' }}</span>
        </span>
      </button>
    </div>
  </header>
</template>
