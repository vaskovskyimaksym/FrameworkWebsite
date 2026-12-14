import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import About from '../views/About.vue'
// import Contact from '../views/Contact.vue'
import Products from '../views/Products.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/products', name: 'products', component: Products },
  { path: '/about', name: 'about', component: About },
  { path: '/contact', redirect: { path: '/', hash: '#contact' } },
  { path: '/sofas', redirect: { name: 'products', query: { category: 'Sofas' } } },
  { path: '/chairs', redirect: { name: 'products', query: { category: 'Chairs' } } },
  { path: '/closets', redirect: { name: 'products', query: { category: 'Closets' } } },
  { path: '/tables', redirect: { name: 'products', query: { category: 'Tables' } } },
  { path: '/armchairs', redirect: { name: 'products', query: { category: 'Armchairs' } } },
  { path: '/dressers', redirect: { name: 'products', query: { category: 'Dressers' } } },
  { path: '/rugs', redirect: { name: 'products', query: { category: 'Rugs' } } },
  { path: '/lamps', redirect: { name: 'products', query: { category: 'Floor lamps' } } },
  { path: '/sets', redirect: { name: 'products', query: { category: 'Sets' } } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }

    return { top: 0 }
  },
})

export default router