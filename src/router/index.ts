import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import RecmView from '@/views/ RecmView.vue'

const routes = [
  { path: '/', component: RecmView },
  // 你可以添加更多路由
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router