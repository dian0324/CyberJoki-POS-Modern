<script setup lang="ts"></script>

<template>
  <!--
    Static, decorative SVG used as a reduced-motion / low-end fallback for the
    Login hero scene. Pure CSS / SVG, no JS.
  -->
  <div class="absolute inset-0">
    <svg
      class="absolute inset-0 h-full w-full"
      viewBox="0 0 600 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="g1" cx="30%" cy="20%" r="80%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.4" />
          <stop offset="60%" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="g2" cx="80%" cy="80%" r="80%">
          <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.55" />
          <stop offset="60%" stop-color="#22d3ee" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="800" fill="url(#g1)" />
      <rect width="600" height="800" fill="url(#g2)" />
      <g stroke="#ffffff" stroke-opacity="0.18" fill="none">
        <circle cx="300" cy="380" r="160" />
        <circle cx="300" cy="380" r="220" />
        <circle cx="300" cy="380" r="280" />
      </g>
    </svg>
  </div>
</template>
