import { http } from '@/shared/api/httpClient'

import type { AuthSession, AuthUser, LoginPayload } from '../models/auth.model'

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthSession> {
    const { data } = await http.post<AuthSession>('/auth/login', payload)
    return data
  },

  async refresh(refreshToken: string): Promise<AuthSession> {
    const { data } = await http.post<AuthSession>('/auth/refresh', {
      refresh_token: refreshToken,
    })
    return data
  },

  async me(): Promise<AuthUser> {
    const { data } = await http.get<AuthUser>('/auth/me')
    return data
  },
}
