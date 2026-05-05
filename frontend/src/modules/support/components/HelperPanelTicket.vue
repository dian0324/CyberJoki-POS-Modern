<script setup lang="ts">
import AppButton from '@/shared/components/ui/AppButton.vue'
import AppInput from '@/shared/components/ui/AppInput.vue'
import {
  ticketCategories,
  ticketPriorities,
  useTicketViewModel,
} from '../viewmodels/useTicketViewModel'

const { form, errors, submitting, submit } = useTicketViewModel()
</script>

<template>
  <form class="flex h-full flex-col" @submit.prevent="submit">
    <div class="flex-1 space-y-3 overflow-y-auto scrollbar-thin px-4 py-3">
      <AppInput
        v-model="form.subject"
        label="Subjek"
        placeholder="Mis. Tidak bisa close shift"
        :error="errors.subject"
        required
      />

      <div class="grid grid-cols-2 gap-3">
        <label class="flex flex-col gap-1.5">
          <span class="text-label uppercase tracking-wide text-text-secondary">Kategori</span>
          <select
            v-model="form.category"
            class="h-11 rounded-md border border-border bg-surface px-3 text-body focus:border-primary focus-ring"
          >
            <option v-for="c in ticketCategories" :key="c.value" :value="c.value">
              {{ c.label }}
            </option>
          </select>
        </label>
        <label class="flex flex-col gap-1.5">
          <span class="text-label uppercase tracking-wide text-text-secondary">Prioritas</span>
          <select
            v-model="form.priority"
            class="h-11 rounded-md border border-border bg-surface px-3 text-body focus:border-primary focus-ring"
          >
            <option v-for="p in ticketPriorities" :key="p.value" :value="p.value">
              {{ p.label }}
            </option>
          </select>
        </label>
      </div>

      <label class="flex flex-col gap-1.5">
        <span class="text-label uppercase tracking-wide text-text-secondary">Pesan</span>
        <textarea
          v-model="form.message"
          rows="5"
          class="resize-none rounded-md border border-border bg-surface px-3 py-2 text-body focus:border-primary focus-ring"
          placeholder="Jelaskan kendala kamu…"
          :aria-invalid="!!errors.message || undefined"
        />
        <p v-if="errors.message" class="text-caption text-danger">{{ errors.message }}</p>
      </label>
    </div>

    <footer class="border-t border-border bg-surface-2 p-3">
      <AppButton type="submit" variant="primary" size="md" block :loading="submitting">
        Kirim tiket
      </AppButton>
    </footer>
  </form>
</template>
