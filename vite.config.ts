/// <reference types="node" />
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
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
    // Keep the entry document runnable even after Pages retires a previous build.
    viteSingleFile(),
    {
      name: 'cors-proxy',
      configureServer: mountProxy,
      configurePreviewServer: mountProxy,
    }
  ],
})
