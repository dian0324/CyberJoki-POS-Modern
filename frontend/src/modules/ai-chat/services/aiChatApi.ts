import { http } from '@/shared/api/httpClient'

import type { AiChatMessage } from '@/modules/support/models/support.model'

export interface AiChatRequest {
  sessionId?: string
  message: string
}

export interface AiChatResponse {
  sessionId: string
  reply: AiChatMessage
}

export const aiChatApi = {
  async send(payload: AiChatRequest): Promise<AiChatResponse> {
    const { data } = await http.post<AiChatResponse>('/ai/chat', payload)
    return data
  },
}
