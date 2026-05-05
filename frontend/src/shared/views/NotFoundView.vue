<script setup lang="ts">
import { RouterLink } from 'vue-router'

import AppButton from '@/shared/components/ui/AppButton.vue'
</script>

<template>
  <div class="flex min-h-dvh items-center justify-center bg-bg p-6 text-center">
    <div class="max-w-md">
      <p class="text-label uppercase tracking-[0.2em] text-text-tertiary">404</p>
      <h1 class="text-display mt-3">Halaman tidak ditemukan</h1>
      <p class="text-body text-text-secondary mt-3">
        URL yang kamu buka tidak tersedia atau sudah dipindahkan. Periksa kembali alamatnya atau
        kembali ke dashboard.
      </p>
      <RouterLink to="/" class="mt-6 inline-block">
        <AppButton variant="primary" size="md">Kembali ke Dashboard</AppButton>
      </RouterLink>
    </div>
  </div>
</template>
