<script setup lang="ts">
import { RouterLink } from 'vue-router'

import AppIcon from '@/shared/components/AppIcon.vue'
import { useMenu } from '@/shared/composables/useMenu'
import { useUiStore } from '@/shared/stores/ui.store'

defineProps<{ open: boolean }>()

const { groups } = useMenu()
const ui = useUiStore()
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="open" class="fixed inset-0 z-40">
        <div class="absolute inset-0 bg-slate-950/40" @click="ui.closeMobileNav" />
        <aside
          class="absolute inset-y-0 left-0 w-[82%] max-w-[320px] bg-surface border-r border-border shadow-xl flex flex-col"
          aria-label="Menu mobile"
        >
          <header
            class="flex h-[var(--layout-topbar-height)] items-center justify-between px-4 border-b border-border"
          >
            <span class="text-button text-text-primary">Menu</span>
            <button
              type="button"
              class="rounded-md p-2 text-text-secondary hover:bg-surface-2 focus-ring"
              aria-label="Tutup menu"
              @click="ui.closeMobileNav"
            >
              <AppIcon name="close" />
            </button>
          </header>
          <nav class="flex-1 overflow-y-auto scrollbar-thin px-2 py-3">
            <div v-for="g in groups" :key="g.key" class="mt-3 first:mt-0">
              <p class="px-3 pb-1 text-label uppercase tracking-wide text-text-tertiary">
                {{ g.label }}
              </p>
              <ul class="flex flex-col">
                <li v-for="i in g.items" :key="i.path">
                  <RouterLink
                    :to="i.path"
                    class="flex items-center gap-3 rounded-md px-3 py-2 text-button text-text-secondary hover:bg-surface-2 hover:text-text-primary"
                    active-class="bg-primary text-primary-fg"
                  >
                    <AppIcon :name="i.icon ?? 'help'" :size="18" />
                    {{ i.label }}
                  </RouterLink>
                </li>
              </ul>
            </div>
          </nav>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 220ms ease;
}
.drawer-enter-active aside,
.drawer-leave-active aside {
  transition: transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from aside,
.drawer-leave-to aside {
  transform: translateX(-100%);
}
</style>
