import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { router } from './app/router'
import { useThemeStore } from './shared/stores/theme.store'

import './styles/main.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Apply theme as early as possible to avoid FOUC.
const theme = useThemeStore()
theme.init()

app.mount('#app')
