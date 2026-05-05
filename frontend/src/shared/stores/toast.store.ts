import { defineStore } from 'pinia'
import { ref } from 'vue'

export type ToastVariant = 'success' | 'warning' | 'danger' | 'info'

export interface Toast {
  id: string
  title: string
  message?: string
  variant: ToastVariant
  duration: number
}

export const useToastStore = defineStore('toast', () => {
  const toasts = ref<Toast[]>([])

  function push(toast: Omit<Toast, 'id' | 'duration'> & { duration?: number }) {
    const id = crypto.randomUUID()
    const next: Toast = {
      id,
      title: toast.title,
      message: toast.message,
      variant: toast.variant,
      duration: toast.duration ?? 4500,
    }
    toasts.value.push(next)
    if (next.duration > 0) {
      window.setTimeout(() => dismiss(id), next.duration)
    }
    return id
  }

  function dismiss(id: string) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return {
    toasts,
    push,
    dismiss,
    success: (title: string, message?: string) => push({ title, message, variant: 'success' }),
    warning: (title: string, message?: string) => push({ title, message, variant: 'warning' }),
    danger: (title: string, message?: string) => push({ title, message, variant: 'danger' }),
    info: (title: string, message?: string) => push({ title, message, variant: 'info' }),
  }
})
