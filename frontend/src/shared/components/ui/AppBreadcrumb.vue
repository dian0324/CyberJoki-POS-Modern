<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

const route = useRoute()

interface Crumb {
  label: string
  to?: string
}

const crumbs = computed<Crumb[]>(() => {
  const matched = route.matched.filter((m) => m.meta?.breadcrumb)
  return [
    { label: 'Beranda', to: '/' },
    ...matched.map((m) => ({
      label: (m.meta.breadcrumb as string) ?? '',
      to: m.path,
    })),
  ]
})
</script>

<template>
  <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 text-caption text-text-secondary">
    <template v-for="(c, i) in crumbs" :key="i">
      <RouterLink
        v-if="c.to && i < crumbs.length - 1"
        :to="c.to"
        class="hover:text-text-primary transition-fast"
        >{{ c.label }}</RouterLink
      >
      <span v-else class="text-text-primary font-medium">{{ c.label }}</span>
      <span v-if="i < crumbs.length - 1" class="text-text-tertiary">/</span>
    </template>
  </nav>
</template>
