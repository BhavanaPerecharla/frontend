import { createRouter, createWebHistory } from 'vue-router';
import Login from '../components/Auth/Login.vue';
import Register from '../components/Auth/Register.vue';
import FDList from '../components/FD/FDList.vue';
import FDCreate from '../components/FD/FDCreate.vue';
import TicketList from '../components/Support/TicketList.vue';
import TicketCreate from '../components/Support/TicketCreate.vue';

import Profile from '../components/Profile.vue';
const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/profile', component: Profile },
  { path: '/fds', component: FDList },
  { path: '/fds/create', component: FDCreate },
  { path: '/tickets', component: TicketList },
  { path: '/tickets/create', component: TicketCreate },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/About.vue') 
  },

   {
    path: '/features',
    name: 'Features',
    component: () => import('../views/Features.vue')
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;