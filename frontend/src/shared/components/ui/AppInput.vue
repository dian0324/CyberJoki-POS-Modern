<script setup lang="ts">
import { computed, useId } from 'vue'

import AppIcon from '@/shared/components/AppIcon.vue'
import { cn } from '@/shared/utils/cn'

const props = defineProps<{
  modelValue?: string | number
  label?: string
  hint?: string
  error?: string
  type?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  iconLeading?: string
  iconTrailing?: string
  id?: string
  autocomplete?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const fallbackId = useId()
const inputId = computed(() => props.id ?? `inp-${fallbackId}`)
const describedBy = computed(() => {
  const ids: string[] = []
  if (props.hint) ids.push(`${inputId.value}-hint`)
  if (props.error) ids.push(`${inputId.value}-err`)
  return ids.length ? ids.join(' ') : undefined
})

function onInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label
      v-if="label"
      :for="inputId"
      class="text-label uppercase tracking-wide text-text-secondary"
    >
      {{ label }}
      <span v-if="required" class="text-danger" aria-hidden="true">*</span>
    </label>

    <div
      :class="
        cn(
          'group flex items-center gap-2 rounded-md border bg-surface px-3 transition-base',
          'focus-within:ring-2 focus-within:ring-ring focus-within:border-primary',
          error ? 'border-danger' : 'border-border',
          disabled && 'opacity-60 pointer-events-none',
        )
      "
    >
      <AppIcon
        v-if="iconLeading"
        :name="iconLeading"
        :size="18"
        class="text-text-tertiary group-focus-within:text-primary"
      />
      <input
        :id="inputId"
        :type="type ?? 'text'"
        :value="modelValue"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :autocomplete="autocomplete"
        :aria-invalid="!!error || undefined"
        :aria-describedby="describedBy"
        class="h-11 w-full bg-transparent text-body text-text-primary placeholder:text-text-tertiary outline-none"
        @input="onInput"
      />
      <AppIcon v-if="iconTrailing" :name="iconTrailing" :size="18" class="text-text-tertiary" />
    </div>

    <p v-if="hint && !error" :id="`${inputId}-hint`" class="text-caption text-text-tertiary">
      {{ hint }}
    </p>
    <p v-if="error" :id="`${inputId}-err`" class="text-caption text-danger">
      {{ error }}
    </p>
  </div>
</template>
