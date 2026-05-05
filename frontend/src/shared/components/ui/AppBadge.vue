<script setup lang="ts">
import { computed } from 'vue'

import { cn } from '@/shared/utils/cn'

type Variant = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'

const props = withDefaults(
  defineProps<{
    variant?: Variant
    dot?: boolean
    size?: 'sm' | 'md'
  }>(),
  { variant: 'neutral', dot: false, size: 'sm' },
)

const variantClasses: Record<Variant, string> = {
  neutral: 'bg-muted text-muted-fg',
  primary: 'bg-primary-subtle text-primary',
  success: 'bg-success-subtle text-success',
  warning: 'bg-warning-subtle text-warning',
  danger: 'bg-danger-subtle text-danger',
  info: 'bg-info-subtle text-info',
}

const sizeClasses = {
  sm: 'h-5 px-2 text-[11px]',
  md: 'h-6 px-2.5 text-caption',
}

const classes = computed(() =>
  cn(
    'inline-flex items-center gap-1.5 rounded-full font-medium',
    variantClasses[props.variant],
    sizeClasses[props.size],
  ),
)
</script>

<template>
  <span :class="classes">
    <span v-if="dot" class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
    <slot />
  </span>
</template>
