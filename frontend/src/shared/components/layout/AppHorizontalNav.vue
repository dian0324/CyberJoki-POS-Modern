<script setup lang="ts">
import { RouterLink } from 'vue-router'

import AppIcon from '@/shared/components/AppIcon.vue'
import { useMenu } from '@/shared/composables/useMenu'

const { items } = useMenu()
</script>

<template>
  <nav
    class="sticky top-[var(--layout-topbar-height)] z-10 flex items-center gap-1 overflow-x-auto scrollbar-thin border-b border-border bg-surface px-4 py-2 sm:px-6"
    aria-label="Navigasi horizontal"
  >
    <RouterLink
      v-for="i in items"
      :key="i.path"
      :to="i.path"
      class="inline-flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-caption text-text-secondary hover:bg-surface-2 hover:text-text-primary transition-fast focus-ring"
      active-class="!bg-primary-subtle !text-primary"
    >
      <AppIcon :name="i.icon ?? 'help'" :size="14" />
      {{ i.label }}
    </RouterLink>
  </nav>
</template>
