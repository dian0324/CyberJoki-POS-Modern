<script setup lang="ts">
import { computed } from 'vue'

import { cn } from '@/shared/utils/cn'

const props = withDefaults(
  defineProps<{
    variant?: 'flat' | 'elevated' | 'outline'
    padded?: boolean
    interactive?: boolean
  }>(),
  { variant: 'flat', padded: true, interactive: false },
)

const classes = computed(() =>
  cn(
    'rounded-xl bg-surface border border-border',
    props.variant === 'elevated' && 'shadow-md',
    props.variant === 'flat' && 'shadow-sm',
    props.variant === 'outline' && 'shadow-none',
    props.padded && 'p-5',
    props.interactive && 'transition-base hover:-translate-y-0.5 hover:shadow-lg cursor-pointer',
  ),
)
</script>

<template>
  <div :class="classes">
    <slot />
  </div>
</template>
