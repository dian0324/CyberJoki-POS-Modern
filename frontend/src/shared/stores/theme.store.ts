import { defineStore } from 'pinia'
import { ref } from 'vue'

export type ThemeMode = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'cj-pos:theme'

export const useThemeStore = defineStore('theme', () => {
  const mode = ref<ThemeMode>('system')
  const resolved = ref<'light' | 'dark'>('light')

  function applyDocClass(next: 'light' | 'dark') {
    const root = document.documentElement
    root.classList.toggle('dark', next === 'dark')
    root.classList.toggle('light', next === 'light')
  }

  function resolve(value: ThemeMode): 'light' | 'dark' {
    if (value === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return value
  }

  function setMode(value: ThemeMode) {
    mode.value = value
    resolved.value = resolve(value)
    applyDocClass(resolved.value)
    localStorage.setItem(STORAGE_KEY, value)
  }

  function init() {
    const stored = (localStorage.getItem(STORAGE_KEY) as ThemeMode | null) ?? 'system'
    setMode(stored)
    if (stored === 'system' && typeof window.matchMedia === 'function') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      mq.addEventListener('change', () => {
        if (mode.value === 'system') {
          resolved.value = resolve('system')
          applyDocClass(resolved.value)
        }
      })
    }
  }

  function toggle() {
    setMode(resolved.value === 'dark' ? 'light' : 'dark')
  }

  return { mode, resolved, init, setMode, toggle }
})
