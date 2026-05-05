<script setup lang="ts">
import { RouterView } from 'vue-router'
import HelperBubble from '@/modules/support/components/HelperBubble.vue'
import ToastViewport from '@/shared/components/feedback/ToastViewport.vue'
</script>

<template>
  <RouterView />
  <HelperBubble />
  <ToastViewport />
</template>
