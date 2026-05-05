import { http } from '@/shared/api/httpClient'

import type { CreateTicketInput, SupportTicket } from '../models/support.model'

export const supportApi = {
  async create(input: CreateTicketInput): Promise<SupportTicket> {
    const { data } = await http.post<SupportTicket>('/support/tickets', input)
    return data
  },
  async list(): Promise<SupportTicket[]> {
    const { data } = await http.get<SupportTicket[]>('/support/tickets')
    return data
  },
}
