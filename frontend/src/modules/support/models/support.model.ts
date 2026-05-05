export type TicketCategory = 'bug' | 'feature_request' | 'billing' | 'inventory' | 'pos' | 'other'

export type TicketPriority = 'low' | 'normal' | 'high' | 'urgent'

export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed'

export interface CreateTicketInput {
  subject: string
  category: TicketCategory
  priority: TicketPriority
  message: string
}

export interface SupportTicket {
  id: string
  subject: string
  category: TicketCategory
  priority: TicketPriority
  status: TicketStatus
  message: string
  createdAt: string
}

export interface AiChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  createdAt: string
}

export interface AiChatSession {
  id: string
  title: string
  messages: AiChatMessage[]
  createdAt: string
}
