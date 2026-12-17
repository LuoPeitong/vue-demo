function readRequiredEnv(name) {
  const value = import.meta.env[name]?.trim()

  if (!value) {
    throw new Error(`缺少前端配置项：${name}`)
  }

  return value
}

const requestTimeoutMs = Number(readRequiredEnv('VITE_REQUEST_TIMEOUT_MS'))

if (!Number.isInteger(requestTimeoutMs) || requestTimeoutMs <= 0) {
  throw new Error('VITE_REQUEST_TIMEOUT_MS 必须是正整数')
}

export const runtimeConfig = Object.freeze({
  appTitle: readRequiredEnv('VITE_APP_TITLE'),
  appEnvironment: readRequiredEnv('VITE_APP_ENV'),
  apiBaseUrl: readRequiredEnv('VITE_API_BASE_URL').replace(/\/+$/, ''),
  requestTimeoutMs,
})
