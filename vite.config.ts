/// <reference types="node" />
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { proxy } from './server/proxy'

function mountProxy(server: ViteDevServer | PreviewServer) {
  server.middlewares.use('/api/proxy', async (req, res) => {
    const response = await proxy(new URL(req.url || '/', 'http://localhost'))
    res.writeHead(response.status, Object.fromEntries(response.headers))
    res.end(Buffer.from(await response.arrayBuffer()))
  })
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'cors-proxy',
      configureServer: mountProxy,
      configurePreviewServer: mountProxy,
    }
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // All third-party code (React, React-DOM, react-icons,
          // react-github-calendar, …) goes in a single `vendor` chunk so React
          // is guaranteed to be initialised before any library that consumes
          // it. Icons are imported by name, so only the ones used are bundled.
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        }
      }
    }
  }
})
