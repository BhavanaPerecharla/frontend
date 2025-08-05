<script setup>
import { ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const showNav = ref(true)

// Hide navbar on login/register
watchEffect(() => {
  showNav.value = !(route.path === '/login' || route.path === '/register' || route.path === '/about' || route.path === '/features' )
})

const logout = () => {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>

<template>
  <div id="app">
    <nav v-if="showNav" class="navbar">
      <h1 class="logo">💰 Digital FD System</h1>
      <ul class="nav-links">
        <li><router-link to="/fds">FDs</router-link></li>
        <li><router-link to="/fds/create">Create FD</router-link></li>
        <li><router-link to="/tickets">Support Tickets</router-link></li>
        <li><router-link to="/tickets/create">Create Ticket</router-link></li>
        <li><button @click="logout" class="logout-btn">Logout</button></li>
      </ul>
    </nav>

    <router-view />
  </div>
</template>

<style scoped>
#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  min-height: 100vh;
  background: linear-gradient(135deg, #302b63, #0f0c29, #24243e);
  color: white;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(to right, #ff0080, #7928ca);
  padding: 1rem 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
  border-bottom: 4px solid #ff66cc;
}

.logo {
  font-size: 1.75rem;
  font-weight: 800;
  color: white;
  letter-spacing: 1px;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-weight: 700;
  letter-spacing: 0.5px;
  font-size: 1rem;
  transition: color 0.2s ease-in-out;
}

.nav-links a:hover {
  color: #ffe0f0;
}

.logout-btn {
  background: #ffffff22;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 0.6rem 1.2rem;
  font-weight: bold;
  font-size: 0.95rem;
  letter-spacing: 1px;
  cursor: pointer;
  transition: background 0.3s ease-in-out, transform 0.2s;
}

.logout-btn:hover {
  background: #ff2a68;
  transform: scale(1.05);
}
</style>