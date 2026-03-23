import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  // 与 GitHub 仓库名一致，站点地址：https://wwzhixiong.github.io/vue3-biog/
  base: '/vue3-biog/',
  build: {
    outDir: 'dist'
  },
  server: {
    port: 5173,
    host: true
  }
})
