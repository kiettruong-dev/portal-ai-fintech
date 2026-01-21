import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
const ReactCompilerConfig = {
  /* ... */
}
// https://vite.dev/config/
export default ({ mode }: any) => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) }
  return defineConfig({
    plugins: [
      react({
        babel: {
          plugins: [['babel-plugin-react-compiler', ReactCompilerConfig]]
        }
      })
    ],
    resolve: {
      alias: [{ find: '@', replacement: '/src' }]
    },
    server: {
      proxy: {
        '/v1': {
          target: process.env.VITE_BASE_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/v1/, '')
        }
      }
    },
    define: { 'process.env': process.env }
  })
}
