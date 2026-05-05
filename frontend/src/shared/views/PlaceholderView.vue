<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import AppCard from '@/shared/components/ui/AppCard.vue'
import AppEmptyState from '@/shared/components/ui/AppEmptyState.vue'
import AppBreadcrumb from '@/shared/components/ui/AppBreadcrumb.vue'

const route = useRoute()
const title = computed(() => (route.meta?.breadcrumb as string | undefined) ?? 'Modul')
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center justify-between md:hidden">
      <AppBreadcrumb />
    </div>
    <header class="flex flex-col gap-1">
      <h1 class="text-h1">{{ title }}</h1>
      <p class="text-body text-text-secondary">
        Modul {{ title.toLowerCase() }} akan dirilis pada PR berikutnya. Halaman ini saat ini
        menjadi placeholder agar navigasi sidebar lengkap.
      </p>
    </header>

    <AppCard padded>
      <AppEmptyState
        icon="sparkles"
        title="Coming soon"
        :description="`Implementasi ${title} (CRUD + ViewModel + service) akan menyusul.`"
      />
    </AppCard>
  </div>
</template>
