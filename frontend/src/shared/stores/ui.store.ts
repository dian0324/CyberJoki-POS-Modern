import { defineStore } from 'pinia'
import { ref } from 'vue'

export type NavMode = 'vertical' | 'horizontal'

const NAV_KEY = 'cj-pos:nav-mode'
const COLLAPSE_KEY = 'cj-pos:sidebar-collapsed'

export const useUiStore = defineStore('ui', () => {
  const navMode = ref<NavMode>((localStorage.getItem(NAV_KEY) as NavMode | null) ?? 'vertical')
  const sidebarCollapsed = ref<boolean>(localStorage.getItem(COLLAPSE_KEY) === '1')
  const mobileNavOpen = ref(false)
  const helperOpen = ref(false)

  function setNavMode(m: NavMode) {
    navMode.value = m
    localStorage.setItem(NAV_KEY, m)
  }

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
    localStorage.setItem(COLLAPSE_KEY, sidebarCollapsed.value ? '1' : '0')
  }

  function openMobileNav() {
    mobileNavOpen.value = true
  }
  function closeMobileNav() {
    mobileNavOpen.value = false
  }
  function toggleHelper() {
    helperOpen.value = !helperOpen.value
  }
  function openHelper() {
    helperOpen.value = true
  }
  function closeHelper() {
    helperOpen.value = false
  }

  return {
    navMode,
    sidebarCollapsed,
    mobileNavOpen,
    helperOpen,
    setNavMode,
    toggleSidebar,
    openMobileNav,
    closeMobileNav,
    toggleHelper,
    openHelper,
    closeHelper,
  }
})
