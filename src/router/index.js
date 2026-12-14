import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
// import About from '../views/About.vue'
// import Contact from '../views/Contact.vue'
import Products from '../views/Products.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/products', name: 'products', component: Products },
  { path: '/about', redirect: { path: '/', hash: '#about-us' } },
  { path: '/contact', redirect: { path: '/', hash: '#contact' } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router