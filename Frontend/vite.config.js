import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function localReviewsApiPlugin() {
  return {
    name: 'local-reviews-api',
    configureServer(server) {
      server.middlewares.use('/api/reviews', async (req, res, next) => {
        try {
          const { default: handler } = await import('./api/reviews.js')
          await handler(req, res)
        } catch (err) {
          next(err)
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, '')
  if (env.DATABASE_URL && !process.env.DATABASE_URL) {
    process.env.DATABASE_URL = env.DATABASE_URL
  }
  if (env.POSTGRES_URL && !process.env.POSTGRES_URL) {
    process.env.POSTGRES_URL = env.POSTGRES_URL
  }

  return {
    plugins: [react(), tailwindcss(), localReviewsApiPlugin()],
  }
})
