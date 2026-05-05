<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'

import AppIcon from '@/shared/components/AppIcon.vue'
import { useUiStore } from '@/shared/stores/ui.store'

import HelperPanelChat from './HelperPanelChat.vue'
import HelperPanelTicket from './HelperPanelTicket.vue'

const ui = useUiStore()
const { helperOpen } = storeToRefs(ui)

type Tab = 'chat' | 'ticket'
const tab = ref<Tab>('chat')
</script>

<template>
  <div class="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6" aria-live="polite">
    <Transition name="bubble-panel">
      <section
        v-if="helperOpen"
        class="mb-3 flex h-[min(70dvh,560px)] w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xl"
        role="dialog"
        aria-label="Bantuan"
      >
        <header
          class="flex items-center justify-between gap-2 border-b border-border bg-gradient-to-br from-primary to-accent px-4 py-3 text-primary-fg"
        >
          <div class="flex items-center gap-2.5">
            <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
              <AppIcon name="sparkles" :size="18" />
            </span>
            <div>
              <p class="text-button">Pusat Bantuan</p>
              <p class="text-caption opacity-80">AI helper & tiket support</p>
            </div>
          </div>
          <button
            type="button"
            class="rounded-md p-1.5 hover:bg-white/15 focus-ring"
            aria-label="Tutup panel bantuan"
            @click="ui.closeHelper"
          >
            <AppIcon name="close" :size="18" />
          </button>
        </header>

        <nav
          class="flex border-b border-border bg-surface-2"
          role="tablist"
          aria-label="Mode bantuan"
        >
          <button
            type="button"
            role="tab"
            :aria-selected="tab === 'chat'"
            class="flex flex-1 items-center justify-center gap-2 py-2.5 text-button transition-fast focus-ring"
            :class="
              tab === 'chat' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'
            "
            @click="tab = 'chat'"
          >
            <AppIcon name="sparkles" :size="14" />
            AI Chat
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="tab === 'ticket'"
            class="flex flex-1 items-center justify-center gap-2 py-2.5 text-button transition-fast focus-ring"
            :class="
              tab === 'ticket' ? 'border-b-2 border-primary text-primary' : 'text-text-secondary'
            "
            @click="tab = 'ticket'"
          >
            <AppIcon name="ticket" :size="14" />
            Buat Tiket
          </button>
        </nav>

        <div class="flex flex-1 flex-col overflow-hidden">
          <HelperPanelChat v-show="tab === 'chat'" />
          <HelperPanelTicket v-show="tab === 'ticket'" />
        </div>
      </section>
    </Transition>

    <button
      type="button"
      class="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-fg shadow-xl transition-base hover:-translate-y-0.5 hover:shadow-glow focus-ring"
      :aria-label="helperOpen ? 'Tutup pusat bantuan' : 'Buka pusat bantuan'"
      :aria-expanded="helperOpen"
      @click="ui.toggleHelper"
    >
      <AppIcon :name="helperOpen ? 'close' : 'sparkles'" :size="22" />
    </button>
  </div>
</template>

<style scoped>
.bubble-panel-enter-active,
.bubble-panel-leave-active {
  transition:
    opacity 200ms ease,
    transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1);
  transform-origin: bottom right;
}
.bubble-panel-enter-from,
.bubble-panel-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
}
</style>
