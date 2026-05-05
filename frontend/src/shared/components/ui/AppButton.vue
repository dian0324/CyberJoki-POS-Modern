<script setup lang="ts">
import { computed } from 'vue'

import { cn } from '@/shared/utils/cn'
import AppSpinner from '@/shared/components/ui/AppSpinner.vue'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger' | 'success' | 'subtle'
type Size = 'xs' | 'sm' | 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    variant?: Variant
    size?: Size
    block?: boolean
    loading?: boolean
    disabled?: boolean
    type?: 'button' | 'submit' | 'reset'
    iconOnly?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    block: false,
    loading: false,
    disabled: false,
    type: 'button',
    iconOnly: false,
  },
)

const variantClasses: Record<Variant, string> = {
  primary: 'bg-primary text-primary-fg hover:bg-primary-hover active:bg-primary-hover shadow-sm',
  secondary: 'bg-surface-2 text-text-primary hover:bg-surface-3 border border-border',
  ghost: 'text-text-primary hover:bg-surface-2',
  outline: 'border border-border text-text-primary hover:bg-surface-2',
  danger: 'bg-danger text-danger-fg hover:opacity-90 shadow-sm',
  success: 'bg-success text-success-fg hover:opacity-90 shadow-sm',
  subtle: 'bg-primary-subtle text-primary hover:bg-primary-subtle/80',
}

const sizeClasses: Record<Size, string> = {
  xs: 'h-7 px-2.5 text-caption gap-1.5',
  sm: 'h-9 px-3 text-button gap-2',
  md: 'h-10 px-4 text-button gap-2',
  lg: 'h-12 px-5 text-button gap-2.5',
}

const iconOnlySize: Record<Size, string> = {
  xs: 'h-7 w-7 p-0',
  sm: 'h-9 w-9 p-0',
  md: 'h-10 w-10 p-0',
  lg: 'h-12 w-12 p-0',
}

const classes = computed(() =>
  cn(
    'inline-flex items-center justify-center rounded-md font-medium transition-base focus-ring select-none',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    variantClasses[props.variant],
    props.iconOnly ? iconOnlySize[props.size] : sizeClasses[props.size],
    props.block && !props.iconOnly && 'w-full',
  ),
)
</script>

<template>
  <button
    :type="type"
    :class="classes"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
  >
    <AppSpinner v-if="loading" :size="size === 'lg' ? 18 : 14" />
    <slot v-else name="leading" />
    <slot />
    <slot name="trailing" />
  </button>
</template>
