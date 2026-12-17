import process from 'node:process'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const requiredVariables = [
    'VITE_APP_TITLE',
    'VITE_REQUEST_TIMEOUT_MS',
    'VITE_APP_ENV',
    'VITE_API_BASE_URL',
  ]
  const missingVariables = requiredVariables.filter((name) => !env[name])

  if (missingVariables.length > 0) {
    throw new Error(
      `缺少 Vite 配置：${missingVariables.join(', ')}。请从 .env.example 创建 .env.${mode}.local。`,
    )
  }

  return {
    plugins: [vue(), vueJsx(), vueDevTools()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
