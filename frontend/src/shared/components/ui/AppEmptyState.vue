<script setup lang="ts">
import AppIcon from '@/shared/components/AppIcon.vue'

withDefaults(
  defineProps<{
    icon?: string
    title?: string
    description?: string
  }>(),
  { icon: 'sparkles', title: 'Belum ada data', description: '' },
)
</script>

<template>
  <div class="flex flex-col items-center justify-center text-center py-12 px-6">
    <div
      class="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary-subtle text-primary"
    >
      <AppIcon :name="icon" :size="28" />
    </div>
    <h3 class="text-h3 mb-1">{{ title }}</h3>
    <p v-if="description" class="text-body text-text-secondary max-w-md">
      {{ description }}
    </p>
    <div v-if="$slots.actions" class="mt-6">
      <slot name="actions" />
    </div>
  </div>
</template>
