<template>
  <div class="container auth-container">
    <div class="glass auth-card">
      <div class="tabs">
        <button :class="{ active: isLogin }" @click="isLogin = true">Login</button>
        <button :class="{ active: !isLogin }" @click="isLogin = false">Signup</button>
      </div>

      <form @submit.prevent="handleSubmit" class="auth-form">
        <div class="field">
          <label>Email</label>
          <input v-model="form.email" type="email" required placeholder="name@example.com" />
        </div>
        <div class="field">
          <label>Password</label>
          <input v-model="form.password" type="password" required />
        </div>
        <div v-if="!isLogin" class="field">
          <label>Nickname</label>
          <input v-model="form.nickname" type="text" placeholder="Your display name" />
        </div>
        
        <button type="submit" class="btn-submit" :disabled="loading">
          {{ loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account') }}
        </button>
        <p v-if="error" class="error">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import { useMutation } from '@vue/apollo-composable'
import gql from 'graphql-tag'

const auth = useAuthStore()
const router = useRouter()
const isLogin = ref(true)
const loading = ref(false)
const error = ref('')

const form = reactive({
  email: '',
  password: '',
  nickname: ''
})

const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password)
  }
`

const SIGNUP_MUTATION = gql`
  mutation Signup($email: String!, $password: String!, $nickname: String) {
    signup(email: $email, password: $password, nickname: $nickname) {
      email
    }
  }
`

const { mutate: loginMutate } = useMutation(LOGIN_MUTATION)
const { mutate: signupMutate } = useMutation(SIGNUP_MUTATION)

const handleSubmit = async () => {
  loading.value = true
  error.value = ''
  try {
    if (isLogin.value) {
      const res = await loginMutate({ email: form.email, password: form.password })
      if (res.data.login) {
        auth.login(res.data.login)
        router.push('/')
      }
    } else {
      await signupMutate({ email: form.email, password: form.password, nickname: form.nickname })
      isLogin.value = true
      form.nickname = ''
    }
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
}
.auth-card {
  width: 100%;
  max-width: 400px;
  padding: 2.5rem;
  border-radius: 1.5rem;
}
.tabs {
  display: flex;
  margin-bottom: 2rem;
  gap: 1rem;
}
.tabs button {
  flex: 1;
  padding: 0.75rem;
  background: none;
  border-bottom: 2px solid transparent;
  color: var(--text-muted);
  font-weight: 600;
}
.tabs button.active {
  color: var(--primary);
  border-bottom-color: var(--primary);
}
.auth-form .field {
  margin-bottom: 1.5rem;
}
.field label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: var(--text-muted);
}
.field input {
  width: 100%;
  padding: 0.75rem;
  background: rgba(255,255,255,0.05);
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  color: white;
  outline: none;
}
.field input:focus {
  border-color: var(--primary);
}
.btn-submit {
  width: 100%;
  padding: 1rem;
  background-color: var(--primary);
  color: white;
  border-radius: 0.75rem;
  font-weight: 700;
  margin-top: 1rem;
}
.error {
  color: var(--accent);
  margin-top: 1rem;
  font-size: 0.9rem;
  text-align: center;
}
</style>
