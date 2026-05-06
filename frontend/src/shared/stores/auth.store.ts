import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface AuthUser {
  id: string
  name: string
  email: string
  is_active: boolean
  is_superuser: boolean
}

const TOKEN_KEY = 'cj-pos:token'
const REFRESH_KEY = 'cj-pos:refresh'
const USER_KEY = 'cj-pos:user'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem(TOKEN_KEY))
  const refreshToken = ref<string | null>(localStorage.getItem(REFRESH_KEY))
  const userJson = localStorage.getItem(USER_KEY)
  const user = ref<AuthUser | null>(userJson ? (JSON.parse(userJson) as AuthUser) : null)

  const isAuthenticated = computed(() => Boolean(token.value && user.value))

  function setSession(nextToken: string, nextRefresh: string, nextUser: AuthUser) {
    token.value = nextToken
    refreshToken.value = nextRefresh
    user.value = nextUser
    localStorage.setItem(TOKEN_KEY, nextToken)
    localStorage.setItem(REFRESH_KEY, nextRefresh)
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
  }

  function clear() {
    token.value = null
    refreshToken.value = null
    user.value = null
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(REFRESH_KEY)
    localStorage.removeItem(USER_KEY)
  }

  return { token, refreshToken, user, isAuthenticated, setSession, clear }
})
