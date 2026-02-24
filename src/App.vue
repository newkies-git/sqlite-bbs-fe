<template>
  <div class="app-wrapper">
    <nav class="glass nav-bar">
      <div class="container nav-content">
        <router-link to="/" class="logo">SQLite BBS</router-link>
        <div class="nav-links">
          <router-link v-if="auth.canWrite" to="/write" class="btn btn-primary">New Post</router-link>
          <router-link v-if="!auth.isAuthenticated" to="/auth" class="btn btn-ghost">Login</router-link>
          <div v-else class="user-info">
            <span>{{ auth.user?.nickname || auth.user?.email }}</span>
            <button @click="logout" class="btn btn-ghost">Logout</button>
          </div>
        </div>
      </div>
    </nav>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

onMounted(() => {
  auth.fetchMe()
})

const logout = () => {
  auth.logout()
  router.push('/')
}
</script>

<style scoped>
.app-wrapper {
  min-height: 100vh;
}
.nav-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--border);
}
.nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
}
.logo {
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #818cf8, #c084fc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.nav-links {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.btn {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight: 600;
}
.btn-primary {
  background-color: var(--primary);
  color: white;
}
.btn-ghost {
  border: 1px solid var(--border);
}
.user-info {
  display: flex;
  gap: 1rem;
  align-items: center;
}
</style>
