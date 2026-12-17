import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { runtimeConfig } from './config/runtime'
import router from './router'

document.title = runtimeConfig.appTitle
document.documentElement.dataset.environment = runtimeConfig.appEnvironment

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
