import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'url'


// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
   resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 3001, // 设置开发服务器端口
    open: true, // 启动时自动打开浏览器
    host: '0.0.0.0',
    proxy: {
      '/host': {
        target: 'https://api.jolin5.com/', // 代理目标地址
        changeOrigin: true, // 是否改变源地址
        rewrite: (path) => path.replace(/^\/host/, ''), // 重写路径
      },
       '/img': {
        target: 'https://v-image-1.fslngzc.com',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/img/, '/mback')
      }
    },
  },
})

