import { ref } from 'vue'

import type { AiChatMessage } from '@/modules/support/models/support.model'

import { aiChatApi } from '../services/aiChatApi'

const FALLBACK_REPLY =
  'AI helper belum dikonfigurasi pada environment ini. Sementara itu, kamu bisa membuka tab “Buat Tiket” untuk dibantu langsung oleh tim support.'

export function useAiChatViewModel() {
  const messages = ref<AiChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Halo! Saya CyberJoki AI. Tanyakan apapun seputar penggunaan POS, inventory, atau laporan — saya akan bantu sebisa mungkin.',
      createdAt: new Date().toISOString(),
    },
  ])
  const input = ref('')
  const sending = ref(false)
  const sessionId = ref<string | undefined>(undefined)

  async function send() {
    const content = input.value.trim()
    if (!content || sending.value) return

    messages.value.push({
      id: crypto.randomUUID(),
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    })
    input.value = ''
    sending.value = true

    try {
      const res = await aiChatApi.send({ sessionId: sessionId.value, message: content })
      sessionId.value = res.sessionId
      messages.value.push(res.reply)
    } catch {
      messages.value.push({
        id: crypto.randomUUID(),
        role: 'assistant',
        content: FALLBACK_REPLY,
        createdAt: new Date().toISOString(),
      })
    } finally {
      sending.value = false
    }
  }

  return { messages, input, sending, send }
}
