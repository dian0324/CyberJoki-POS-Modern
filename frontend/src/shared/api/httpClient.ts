import axios, { type AxiosInstance } from 'axios'

import { useAuthStore } from '@/shared/stores/auth.store'

const baseURL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'

export const http: AxiosInstance = axios.create({
  baseURL,
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json' },
})

http.interceptors.request.use((config) => {
  const auth = useAuthStore()
  if (auth.token) {
    config.headers.Authorization = `Bearer ${auth.token}`
  }
  return config
})

let isRefreshing = false
let refreshSubscribers: ((token: string) => void)[] = []

function subscribeTokenRefresh(cb: (token: string) => void) {
  refreshSubscribers.push(cb)
}

function onTokenRefreshed(token: string) {
  refreshSubscribers.forEach((cb) => cb(token))
  refreshSubscribers = []
}

http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    if (error?.response?.status === 401 && !originalRequest._retry) {
      const auth = useAuthStore()
      if (auth.refreshToken && !originalRequest.url?.includes('/auth/refresh')) {
        if (isRefreshing) {
          return new Promise((resolve) => {
            subscribeTokenRefresh((token: string) => {
              originalRequest.headers.Authorization = `Bearer ${token}`
              resolve(http(originalRequest))
            })
          })
        }
        originalRequest._retry = true
        isRefreshing = true
        try {
          const { data } = await http.post('/auth/refresh', {
            refresh_token: auth.refreshToken,
          })
          auth.setSession(data.accessToken, data.refreshToken, data.user)
          onTokenRefreshed(data.accessToken)
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`
          return http(originalRequest)
        } catch {
          auth.clear()
        } finally {
          isRefreshing = false
        }
      } else {
        auth.clear()
      }
    }
    return Promise.reject(error)
  },
)
