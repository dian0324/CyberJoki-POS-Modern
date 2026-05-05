import { reactive, ref } from 'vue'

import { useToastStore } from '@/shared/stores/toast.store'

import type { CreateTicketInput, TicketCategory, TicketPriority } from '../models/support.model'
import { supportApi } from '../services/supportApi'

interface FormErrors {
  subject?: string
  message?: string
}

export const ticketCategories: { value: TicketCategory; label: string }[] = [
  { value: 'bug', label: 'Bug / Error' },
  { value: 'feature_request', label: 'Permintaan fitur' },
  { value: 'billing', label: 'Pembayaran / Tagihan' },
  { value: 'inventory', label: 'Inventory' },
  { value: 'pos', label: 'POS / Kasir' },
  { value: 'other', label: 'Lainnya' },
]

export const ticketPriorities: { value: TicketPriority; label: string }[] = [
  { value: 'low', label: 'Rendah' },
  { value: 'normal', label: 'Normal' },
  { value: 'high', label: 'Tinggi' },
  { value: 'urgent', label: 'Mendesak' },
]

export function useTicketViewModel() {
  const toast = useToastStore()

  const form = reactive<CreateTicketInput>({
    subject: '',
    category: 'bug',
    priority: 'normal',
    message: '',
  })
  const errors = reactive<FormErrors>({})
  const submitting = ref(false)

  function validate(): boolean {
    errors.subject = form.subject.trim().length < 4 ? 'Subjek minimal 4 karakter.' : undefined
    errors.message = form.message.trim().length < 10 ? 'Pesan minimal 10 karakter.' : undefined
    return !errors.subject && !errors.message
  }

  async function submit(): Promise<boolean> {
    if (!validate()) return false
    submitting.value = true
    try {
      await supportApi.create({
        subject: form.subject.trim(),
        category: form.category,
        priority: form.priority,
        message: form.message.trim(),
      })
      toast.success('Tiket terkirim', 'Tim support akan segera menanggapi.')
      form.subject = ''
      form.message = ''
      form.category = 'bug'
      form.priority = 'normal'
      return true
    } catch (err) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ??
        'Gagal mengirim tiket. Coba lagi nanti.'
      toast.danger('Gagal kirim tiket', message)
      return false
    } finally {
      submitting.value = false
    }
  }

  return { form, errors, submitting, submit }
}
