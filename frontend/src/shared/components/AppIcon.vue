<script setup lang="ts">
/**
 * Lightweight inline-SVG icon set. Adding all icons here keeps bundle size
 * minimal and avoids a runtime icon library dependency.
 */
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    name: string
    size?: number | string
  }>(),
  { size: 20 },
)

const dim = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="dim"
    :height="dim"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <!-- Layout / nav -->
    <g v-if="name === 'dashboard'">
      <rect x="3" y="3" width="7" height="9" rx="2" />
      <rect x="14" y="3" width="7" height="5" rx="2" />
      <rect x="14" y="12" width="7" height="9" rx="2" />
      <rect x="3" y="16" width="7" height="5" rx="2" />
    </g>
    <g v-else-if="name === 'pos'">
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M7 6V4h10v2" />
      <path d="M7 11h10M7 15h6" />
    </g>
    <g v-else-if="name === 'box'">
      <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
      <path d="M3 8l9 5 9-5" />
      <path d="M12 13v8" />
    </g>
    <g v-else-if="name === 'archive'">
      <rect x="3" y="4" width="18" height="4" rx="1" />
      <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8" />
      <path d="M10 12h4" />
    </g>
    <g v-else-if="name === 'arrows'">
      <path d="M7 7h11l-3-3" />
      <path d="M17 17H6l3 3" />
    </g>
    <g v-else-if="name === 'clipboard'">
      <rect x="6" y="4" width="12" height="17" rx="2" />
      <rect x="9" y="2" width="6" height="4" rx="1" />
      <path d="M9 12h6M9 16h4" />
    </g>
    <g v-else-if="name === 'cart'">
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M3 4h2l2.5 12h12L22 8H6" />
    </g>
    <g v-else-if="name === 'truck'">
      <path d="M3 7h11v9H3z" />
      <path d="M14 10h5l2 3v3h-7" />
      <circle cx="7" cy="18" r="1.5" />
      <circle cx="17" cy="18" r="1.5" />
    </g>
    <g v-else-if="name === 'users'">
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M21.5 18a4.5 4.5 0 0 0-6-4.2" />
    </g>
    <g v-else-if="name === 'star'">
      <path d="m12 3 2.7 5.7L21 9.5l-4.5 4.2 1 6.3L12 17l-5.5 3 1-6.3L3 9.5l6.3-.8z" />
    </g>
    <g v-else-if="name === 'bolt'">
      <path d="M13 3 4 14h7l-1 7 9-11h-7z" />
    </g>
    <g v-else-if="name === 'chart'">
      <path d="M3 21h18" />
      <path d="M6 17V9" />
      <path d="M11 17V5" />
      <path d="M16 17v-7" />
      <path d="M21 17V12" />
    </g>
    <g v-else-if="name === 'book'">
      <path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z" />
      <path d="M4 17h14" />
    </g>
    <g v-else-if="name === 'wallet'">
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M16 12h4v4h-4z" />
      <path d="M3 9h13" />
    </g>
    <g v-else-if="name === 'building'">
      <rect x="4" y="3" width="16" height="18" rx="1.5" />
      <path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2" />
    </g>
    <g v-else-if="name === 'shield'">
      <path d="M12 3 4 6v6c0 4.6 3.4 8.4 8 9 4.6-.6 8-4.4 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </g>
    <g v-else-if="name === 'gear'">
      <circle cx="12" cy="12" r="3" />
      <path
        d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1A2 2 0 1 1 7 4.3l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
      />
    </g>
    <g v-else-if="name === 'help'">
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .8-1 1.7" />
      <circle cx="12" cy="17" r="0.6" fill="currentColor" stroke="none" />
    </g>

    <!-- UI controls -->
    <g v-else-if="name === 'menu'">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </g>
    <g v-else-if="name === 'close'">
      <path d="M6 6l12 12M18 6l-12 12" />
    </g>
    <g v-else-if="name === 'chevron-left'">
      <path d="M14 6l-6 6 6 6" />
    </g>
    <g v-else-if="name === 'chevron-right'">
      <path d="M10 6l6 6-6 6" />
    </g>
    <g v-else-if="name === 'chevron-down'">
      <path d="M6 9l6 6 6-6" />
    </g>
    <g v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </g>
    <g v-else-if="name === 'sun'">
      <circle cx="12" cy="12" r="4" />
      <path
        d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"
      />
    </g>
    <g v-else-if="name === 'moon'">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </g>
    <g v-else-if="name === 'bell'">
      <path d="M6 8a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </g>
    <g v-else-if="name === 'plus'">
      <path d="M12 5v14M5 12h14" />
    </g>
    <g v-else-if="name === 'minus'">
      <path d="M5 12h14" />
    </g>
    <g v-else-if="name === 'trash'">
      <path d="M4 7h16" />
      <path d="M10 11v6M14 11v6" />
      <path d="M5 7l1 13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-13" />
      <path d="M9 7V4h6v3" />
    </g>
    <g v-else-if="name === 'send'">
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4z" />
    </g>
    <g v-else-if="name === 'sparkles'">
      <path d="M5 3v4M3 5h4M19 13v4M17 15h4M13 3l2.5 5L21 10l-5.5 2L13 17l-2.5-5L5 10l5.5-2z" />
    </g>
    <g v-else-if="name === 'ticket'">
      <path
        d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"
      />
      <path d="M9 6v12" stroke-dasharray="2 2" />
    </g>
    <g v-else-if="name === 'logout'">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </g>
    <g v-else-if="name === 'eye'">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </g>
    <g v-else-if="name === 'eye-off'">
      <path d="m3 3 18 18" />
      <path d="M10.6 10.6a3 3 0 0 0 4.2 4.2" />
      <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7-1 1.7-2.5 3.4-4.4 4.7" />
      <path d="M6.3 6.3C3.6 8 2 12 2 12s3.5 7 10 7c2 0 3.7-.5 5.2-1.3" />
    </g>
    <!-- Fallback: tiny dot -->
    <circle v-else cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
  </svg>
</template>
