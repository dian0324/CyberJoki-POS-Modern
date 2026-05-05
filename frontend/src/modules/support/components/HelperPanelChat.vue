<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'

import AppIcon from '@/shared/components/AppIcon.vue'
import AppButton from '@/shared/components/ui/AppButton.vue'
import { useAiChatViewModel } from '@/modules/ai-chat/viewmodels/useAiChatViewModel'

const { messages, input, sending, send } = useAiChatViewModel()
const scroller = ref<HTMLElement | null>(null)

watch(
  messages,
  async () => {
    await nextTick()
    if (scroller.value) scroller.value.scrollTop = scroller.value.scrollHeight
  },
  { deep: true },
)

function onSubmit(e: Event) {
  e.preventDefault()
  send()
}
</script>

<template>
  <div class="flex h-full flex-col">
    <div ref="scroller" class="flex-1 overflow-y-auto scrollbar-thin px-4 py-3 space-y-3">
      <div
        v-for="m in messages"
        :key="m.id"
        :class="[
          'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-body whitespace-pre-line',
          m.role === 'user'
            ? 'ml-auto bg-primary text-primary-fg rounded-br-sm'
            : 'bg-surface-2 text-text-primary rounded-bl-sm',
        ]"
      >
        {{ m.content }}
      </div>
      <p v-if="sending" class="text-caption text-text-tertiary">AI sedang mengetik…</p>
    </div>

    <form class="flex items-end gap-2 border-t border-border bg-surface-2 p-3" @submit="onSubmit">
      <label class="sr-only" for="ai-input">Pesan</label>
      <textarea
        id="ai-input"
        v-model="input"
        rows="1"
        placeholder="Tanyakan sesuatu…"
        class="max-h-32 min-h-[44px] flex-1 resize-none rounded-md border border-border bg-surface px-3 py-2 text-body focus:border-primary focus-ring"
        @keydown.enter.exact.prevent="send"
      />
      <AppButton
        type="submit"
        variant="primary"
        size="md"
        :loading="sending"
        icon-only
        aria-label="Kirim"
      >
        <AppIcon name="send" :size="16" />
      </AppButton>
    </form>
  </div>
</template>
