<script setup lang="ts">
import { storeToRefs } from 'pinia'

import AppIcon from '@/shared/components/AppIcon.vue'
import { useToastStore } from '@/shared/stores/toast.store'

const store = useToastStore()
const { toasts } = storeToRefs(store)

const variantStyles: Record<string, { bg: string; icon: string }> = {
  success: { bg: 'bg-success-subtle text-success', icon: 'star' },
  warning: { bg: 'bg-warning-subtle text-warning', icon: 'bell' },
  danger: { bg: 'bg-danger-subtle text-danger', icon: 'close' },
  info: { bg: 'bg-info-subtle text-info', icon: 'help' },
}
</script>

<template>
  <div
    class="pointer-events-none fixed top-4 right-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2"
    role="status"
    aria-live="polite"
  >
    <TransitionGroup name="toast" tag="div" class="flex flex-col gap-2">
      <div
        v-for="t in toasts"
        :key="t.id"
        class="pointer-events-auto rounded-xl border border-border bg-surface shadow-lg overflow-hidden"
      >
        <div class="flex items-start gap-3 p-4">
          <span
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
            :class="variantStyles[t.variant]?.bg"
          >
            <AppIcon :name="variantStyles[t.variant]?.icon ?? 'help'" :size="18" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-button text-text-primary">{{ t.title }}</p>
            <p v-if="t.message" class="text-caption text-text-secondary mt-0.5">
              {{ t.message }}
            </p>
          </div>
          <button
            type="button"
            class="rounded-md p-1 text-text-tertiary hover:bg-surface-2"
            aria-label="Tutup notifikasi"
            @click="store.dismiss(t.id)"
          >
            <AppIcon name="close" :size="16" />
          </button>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition:
    transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 200ms ease;
}
.toast-enter-from {
  opacity: 0;
  transform: translateX(40px);
}
.toast-leave-to {
  opacity: 0;
  transform: translateX(40px);
}
</style>
