import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const previewMode = process.env.BASE44_PREVIEW_MODE === '1'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    // The sandbox preview proxy forwards a rotating sandbox hostname and the
    // public preview origin. Only widened when the preview flag is exactly "1".
    allowedHosts: previewMode && process.env.BASE44_SANDBOX_HOST_DOMAIN
      ? [`.${process.env.BASE44_SANDBOX_HOST_DOMAIN}`]
      : undefined,
    watch: {
      usePolling: previewMode,
      interval: 300,
    },
  },
})
