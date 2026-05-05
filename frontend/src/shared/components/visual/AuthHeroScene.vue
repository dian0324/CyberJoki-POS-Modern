<script setup lang="ts">
/**
 * Lightweight animated hero for the login page. Pure SVG + CSS — no Three.js
 * dependency in PR #1 (we keep the bundle small). Designed to be lazy-loaded
 * via defineAsyncComponent so it never blocks the auth route render.
 *
 * The intent is to look like a futuristic data orb: concentric rings + drifting
 * particles + soft gradient. Honors prefers-reduced-motion (parent component
 * picks AuthHeroFallback in that case, but we double-guard in the keyframes).
 */
</script>

<template>
  <div class="absolute inset-0 overflow-hidden" aria-hidden="true">
    <!-- Soft glows -->
    <div class="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-accent/40 blur-3xl orb" />
    <div
      class="absolute right-0 bottom-0 h-[34rem] w-[34rem] rounded-full bg-primary/40 blur-3xl orb-2"
    />

    <!-- Concentric rings -->
    <svg
      class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ring-svg"
      viewBox="0 0 600 600"
      width="640"
      height="640"
    >
      <g stroke="white" stroke-opacity="0.22" fill="none" stroke-width="1.2">
        <circle cx="300" cy="300" r="80" />
        <circle cx="300" cy="300" r="140" />
        <circle cx="300" cy="300" r="200" />
        <circle cx="300" cy="300" r="260" />
      </g>
      <g fill="white" fill-opacity="0.85">
        <circle cx="380" cy="300" r="3.5">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 300 300"
            to="360 300 300"
            dur="14s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="300" cy="160" r="2.5">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 300 300"
            to="-360 300 300"
            dur="22s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="160" cy="300" r="2">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 300 300"
            to="360 300 300"
            dur="32s"
            repeatCount="indefinite"
          />
        </circle>
      </g>
    </svg>

    <!-- Sparkle dots -->
    <div class="absolute inset-0">
      <span
        v-for="i in 24"
        :key="i"
        class="dot"
        :style="{
          left: `${(i * 73) % 100}%`,
          top: `${(i * 37) % 100}%`,
          animationDelay: `${(i % 8) * 0.4}s`,
        }"
      />
    </div>
  </div>
</template>

<style scoped>
.orb {
  animation: drift 16s ease-in-out infinite alternate;
}
.orb-2 {
  animation: drift2 22s ease-in-out infinite alternate;
}

@keyframes drift {
  from {
    transform: translate3d(0, 0, 0) scale(1);
  }
  to {
    transform: translate3d(40px, -30px, 0) scale(1.05);
  }
}
@keyframes drift2 {
  from {
    transform: translate3d(0, 0, 0) scale(1);
  }
  to {
    transform: translate3d(-30px, -20px, 0) scale(1.07);
  }
}

.dot {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 9999px;
  background: rgb(255 255 255 / 0.7);
  animation: twinkle 3.2s ease-in-out infinite;
  filter: drop-shadow(0 0 6px rgb(255 255 255 / 0.6));
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.15;
    transform: scale(0.6);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .orb,
  .orb-2,
  .dot {
    animation: none !important;
  }
}
</style>
