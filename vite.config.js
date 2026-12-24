import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const githubContributionsProxy = {
  '/api/github-contributions': {
    target: 'https://github.com',
    changeOrigin: true,
    rewrite: () => '/users/srushtik26/contributions',
  },
}

export default defineConfig({
  plugins: [react()],
  server: { proxy: githubContributionsProxy },
  preview: { proxy: githubContributionsProxy },
})