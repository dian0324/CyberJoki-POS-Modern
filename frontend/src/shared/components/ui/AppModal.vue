<script setup lang="ts">
import { onKeyStroke } from '@vueuse/core'

import AppIcon from '@/shared/components/AppIcon.vue'

const props = defineProps<{
  open: boolean
  title?: string
  description?: string
  size?: 'sm' | 'md' | 'lg'
  closeOnEscape?: boolean
  closeOnBackdrop?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void
}>()

function close() {
  emit('update:open', false)
}

onKeyStroke('Escape', () => {
  if (props.open && props.closeOnEscape !== false) close()
})

const sizeClass = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center px-4"
        role="dialog"
        aria-modal="true"
      >
        <div
          class="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
          @click="closeOnBackdrop !== false && close()"
        />
        <div
          :class="[
            'relative w-full rounded-2xl bg-surface border border-border shadow-xl anim-slide-up',
            sizeClass[size ?? 'md'],
          ]"
        >
          <header class="flex items-start justify-between gap-4 px-6 pt-5">
            <div>
              <h2 v-if="title" class="text-h3">{{ title }}</h2>
              <p v-if="description" class="text-body text-text-secondary mt-1">
                {{ description }}
              </p>
            </div>
            <button
              type="button"
              class="-mr-2 rounded-md p-2 text-text-tertiary hover:bg-surface-2 focus-ring"
              aria-label="Tutup"
              @click="close"
            >
              <AppIcon name="close" />
            </button>
          </header>
          <div class="px-6 py-5">
            <slot />
          </div>
          <footer
            v-if="$slots.footer"
            class="flex justify-end gap-2 border-t border-border px-6 py-4 bg-surface-2 rounded-b-2xl"
          >
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 200ms ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
