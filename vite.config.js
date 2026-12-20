import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In the hosted sandbox the dev server is reached through a proxied host, so it
// must accept the sandbox's hostname. This only applies when the platform sets
// BASE44_PREVIEW_MODE=1; everywhere else the default Vite behaviour is kept.
const previewMode = process.env.BASE44_PREVIEW_MODE === '1'
const sandboxHostDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: false,
    ...(previewMode && sandboxHostDomain
      ? { allowedHosts: [`.${sandboxHostDomain}`] }
      : {}),
  },
})
