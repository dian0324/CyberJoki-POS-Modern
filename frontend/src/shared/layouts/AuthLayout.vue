<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

import AppSpinner from '@/shared/components/ui/AppSpinner.vue'

const usesReducedMotion =
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const HeroScene = defineAsyncComponent({
  loader: () => import('@/shared/components/visual/AuthHeroScene.vue'),
  loadingComponent: {
    template: '<div class="h-full w-full skeleton" aria-hidden="true" />',
  },
  delay: 80,
  timeout: 6000,
})

const HeroFallback = defineAsyncComponent(
  () => import('@/shared/components/visual/AuthHeroFallback.vue'),
)
</script>

<template>
  <div class="min-h-dvh grid lg:grid-cols-2 bg-bg">
    <!-- Visual hero (lazy-loaded; static fallback for reduced-motion / SSR) -->
    <aside class="relative hidden lg:block overflow-hidden" aria-hidden="true">
      <div class="absolute inset-0 bg-gradient-to-br from-primary via-primary-hover to-accent" />
      <Suspense>
        <component :is="usesReducedMotion ? HeroFallback : HeroScene" />
        <template #fallback>
          <div class="flex h-full w-full items-center justify-center text-primary-fg/70">
            <AppSpinner :size="28" />
          </div>
        </template>
      </Suspense>

      <div class="absolute inset-x-0 bottom-0 p-10 text-primary-fg">
        <p class="text-label uppercase tracking-[0.2em] opacity-80">CyberJoki POS Modern</p>
        <h1 class="text-display mt-3 max-w-md">
          Operasional kasir, multi cabang, & analitik dalam satu platform.
        </h1>
        <p class="mt-3 max-w-md text-body opacity-90">
          Built for retail, F&amp;B, supermarket, & service business — fast, presisi, dan modern.
        </p>
      </div>
    </aside>

    <main class="flex flex-col items-center justify-center px-6 py-10 sm:px-10">
      <RouterView />
    </main>
  </div>
</template>
