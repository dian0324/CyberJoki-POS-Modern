export interface LoginPayload {
  email: string
  password: string
  remember: boolean
}

export interface AuthSession {
  accessToken: string
  user: {
    id: string
    name: string
    email: string
    role: string
  }
}
