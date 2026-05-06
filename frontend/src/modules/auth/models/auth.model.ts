export interface LoginPayload {
  email: string
  password: string
  remember: boolean
}

export interface AuthUser {
  id: string
  name: string
  email: string
  is_active: boolean
  is_superuser: boolean
}

export interface AuthSession {
  accessToken: string
  refreshToken: string
  user: AuthUser
}
