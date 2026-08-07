import { createRouter, createWebHashHistory } from 'vue-router'
import Policy from '@/views/Policy.vue'
import YomuPolicy from '@/views/YomuPolicy.vue'
import Issues from '@/views/Issues.vue'
import Home from '@/views/Home.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: Policy,
    },
    {
      path: '/xpageIssues',
      name: 'xpageIssues',
      component: Issues,
    },
    {
      path: '/yomuPrivacy',
      name: 'yomuPrivacy',
      component: YomuPolicy,
    },
  ],
})

export default router
