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
  { path: '/sofas', redirect: { name: 'products' } },
  { path: '/chairs', redirect: { name: 'products' } },
  { path: '/closets', redirect: { name: 'products' } },
  { path: '/tables', redirect: { name: 'products' } },
  { path: '/armchairs', redirect: { name: 'products' } },
  { path: '/dressers', redirect: { name: 'products' } },
  { path: '/rugs', redirect: { name: 'products' } },
  { path: '/floor-lamps', redirect: { name: 'products' } },
  { path: '/sets', redirect: { name: 'products' } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router