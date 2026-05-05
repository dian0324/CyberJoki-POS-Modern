<script setup lang="ts">
import AppIcon from '@/shared/components/AppIcon.vue'
import AppButton from '@/shared/components/ui/AppButton.vue'
import AppInput from '@/shared/components/ui/AppInput.vue'

import { useLoginViewModel } from '../viewmodels/useLoginViewModel'

const { form, errors, submitting, canSubmit, submit, togglePassword } = useLoginViewModel()
</script>

<template>
  <section class="flex w-full max-w-md flex-col">
    <div class="mb-8 flex items-center gap-3">
      <span
        class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-fg font-bold"
        aria-hidden="true"
        >CJ</span
      >
      <div>
        <p class="text-label uppercase tracking-[0.18em] text-text-tertiary">CyberJoki</p>
        <p class="text-button text-text-primary">POS Modern</p>
      </div>
    </div>

    <h1 class="text-display">Masuk ke akun kamu</h1>
    <p class="mt-3 text-body text-text-secondary">
      Kelola kasir, inventory, multi-cabang, & laporan dalam satu dashboard.
    </p>

    <form class="mt-8 flex flex-col gap-4" novalidate @submit.prevent="submit">
      <AppInput
        v-model="form.email"
        label="Email"
        type="email"
        placeholder="kamu@perusahaan.com"
        icon-leading="search"
        :error="errors.email"
        autocomplete="email"
        required
      />

      <div>
        <AppInput
          v-model="form.password"
          label="Password"
          :type="form.showPassword ? 'text' : 'password'"
          placeholder="••••••••"
          :error="errors.password"
          autocomplete="current-password"
          required
        >
        </AppInput>
        <button
          type="button"
          class="mt-1 inline-flex items-center gap-1 text-caption text-text-secondary hover:text-text-primary"
          @click="togglePassword"
        >
          <AppIcon :name="form.showPassword ? 'eye-off' : 'eye'" :size="14" />
          {{ form.showPassword ? 'Sembunyikan password' : 'Tampilkan password' }}
        </button>
      </div>

      <label class="flex items-center gap-2 text-caption text-text-secondary">
        <input
          v-model="form.remember"
          type="checkbox"
          class="h-4 w-4 rounded border-border text-primary focus-ring"
        />
        Ingat saya di perangkat ini
      </label>

      <p v-if="errors.general" class="text-caption text-danger">{{ errors.general }}</p>

      <AppButton
        type="submit"
        variant="primary"
        size="lg"
        block
        :loading="submitting"
        :disabled="!canSubmit"
      >
        Masuk
      </AppButton>

      <p class="text-center text-caption text-text-tertiary">
        Lupa password?
        <a href="#" class="text-primary hover:underline">Pulihkan akun</a>
      </p>
    </form>

    <footer class="mt-10 text-caption text-text-tertiary">
      &copy; {{ new Date().getFullYear() }} CyberJoki — All rights reserved.
    </footer>
  </section>
</template>
