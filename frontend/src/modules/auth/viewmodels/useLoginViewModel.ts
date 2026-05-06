import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

import { useAuthStore } from '@/shared/stores/auth.store'
import { useToastStore } from '@/shared/stores/toast.store'

import { authApi } from '../services/authApi'

interface FormState {
  email: string
  password: string
  remember: boolean
  showPassword: boolean
}

interface FormErrors {
  email?: string
  password?: string
  general?: string
}

export function useLoginViewModel() {
  const router = useRouter()
  const auth = useAuthStore()
  const toast = useToastStore()

  const form = reactive<FormState>({
    email: '',
    password: '',
    remember: true,
    showPassword: false,
  })

  const errors = reactive<FormErrors>({})
  const submitting = ref(false)

  const canSubmit = computed(
    () => form.email.length > 3 && form.password.length >= 4 && !submitting.value,
  )

  function validate(): boolean {
    errors.email = undefined
    errors.password = undefined
    errors.general = undefined

    if (!form.email) errors.email = 'Email wajib diisi.'
    else if (!/.+@.+\..+/.test(form.email)) errors.email = 'Format email tidak valid.'

    if (!form.password) errors.password = 'Password wajib diisi.'
    else if (form.password.length < 4) errors.password = 'Password minimal 4 karakter.'

    return !errors.email && !errors.password
  }

  async function submit() {
    if (!validate()) return
    submitting.value = true
    try {
      const session = await authApi.login({
        email: form.email,
        password: form.password,
        remember: form.remember,
      })
      auth.setSession(session.accessToken, session.refreshToken, session.user)
      toast.success('Berhasil masuk', `Selamat datang, ${session.user.name}.`)
      await router.push({ name: 'dashboard' })
    } catch (err) {
      const message =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Email atau password salah.'
      errors.general = message
      toast.danger('Login gagal', message)
    } finally {
      submitting.value = false
    }
  }

  function togglePassword() {
    form.showPassword = !form.showPassword
  }

  return { form, errors, submitting, canSubmit, submit, togglePassword }
}
