import { http } from '@/shared/api/httpClient'

import type { AuthSession, LoginPayload } from '../models/auth.model'

export const authApi = {
  /**
   * POST /auth/login
   *
   * In PR #1 the backend `/auth/*` endpoints are scaffolded but not fully wired
   * to a user store yet. To allow Login UI to function end-to-end during
   * development, this method falls back to a mock session if the API isn't
   * reachable. The fallback is removed in the auth-completion PR.
   */
  async login(payload: LoginPayload): Promise<AuthSession> {
    try {
      const { data } = await http.post<AuthSession>('/auth/login', payload)
      return data
    } catch (err) {
      if (import.meta.env.DEV) {
        // dev fallback so the UI can be exercised without a running backend
        return {
          accessToken: 'dev.fake.jwt',
          user: {
            id: 'usr-dev',
            name: 'Demo Owner',
            email: payload.email,
            role: 'Owner',
          },
        }
      }
      throw err
    }
  },
}
