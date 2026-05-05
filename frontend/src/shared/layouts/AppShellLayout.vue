<script setup lang="ts">
import { computed, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { useBreakpoints, breakpointsTailwind } from '@vueuse/core'

import AppSidebar from '@/shared/components/layout/AppSidebar.vue'
import AppTopbar from '@/shared/components/layout/AppTopbar.vue'
import AppHorizontalNav from '@/shared/components/layout/AppHorizontalNav.vue'
import AppMobileNav from '@/shared/components/layout/AppMobileNav.vue'
import { useUiStore } from '@/shared/stores/ui.store'

const ui = useUiStore()
const { navMode, sidebarCollapsed, mobileNavOpen } = storeToRefs(ui)

const breakpoints = useBreakpoints(breakpointsTailwind)
const isDesktop = breakpoints.greaterOrEqual('lg')

const route = useRoute()

watch(route, () => ui.closeMobileNav())

const showSidebar = computed(() => isDesktop.value && navMode.value === 'vertical')
const showHorizontal = computed(() => isDesktop.value && navMode.value === 'horizontal')
const sidebarWidth = computed(() => {
  if (!showSidebar.value) return '0px'
  return sidebarCollapsed.value ? 'var(--layout-sidebar-collapsed)' : 'var(--layout-sidebar-width)'
})
</script>

<template>
  <div class="min-h-dvh bg-bg text-text-primary">
    <AppSidebar v-if="showSidebar" />

    <div
      class="flex min-h-dvh flex-col transition-base"
      :style="{ marginLeft: showSidebar ? sidebarWidth : '0' }"
    >
      <AppTopbar :is-desktop="isDesktop" />
      <AppHorizontalNav v-if="showHorizontal" />

      <main class="flex-1 px-4 py-5 sm:px-6 lg:px-8">
        <RouterView v-slot="{ Component }">
          <Transition name="fade-in" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </main>
    </div>

    <AppMobileNav v-if="!isDesktop" :open="mobileNavOpen" />
  </div>
</template>

<style scoped>
.fade-in-enter-active,
.fade-in-leave-active {
  transition: opacity 160ms ease;
}
.fade-in-enter-from,
.fade-in-leave-to {
  opacity: 0;
}
</style>
