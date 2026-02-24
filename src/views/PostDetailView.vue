<template>
  <div class="container detail-container">
    <div v-if="loading" class="loading">Loading post...</div>
    <div v-else-if="post" class="glass detail-card">
      <div class="header">
        <div class="meta-row">
          <span class="group" v-if="post.group">{{ post.group.name }}</span>
          <span class="tag" v-if="post.isImportant">IMPORTANT</span>
        </div>
        <h1 class="title">{{ post.title }}</h1>
        <div class="author-info">
          <span class="avatar">{{ post.author.nickname?.charAt(0) || post.author.email.charAt(0) }}</span>
          <div class="author-meta">
            <div class="author-name">{{ post.author.nickname || post.author.email }}</div>
            <div class="date">{{ formatDate(post.createdAt) }}</div>
          </div>
        </div>
      </div>
      <div class="content">
        {{ post.content }}
      </div>
      <div class="footer">
        <button @click="router.back()" class="btn-back">Back to list</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useQuery } from '@vue/apollo-composable'
import gql from 'graphql-tag'
import { computed } from 'vue'

const route = useRoute()
const router = useRouter()

const GET_POST = gql`
  query GetPost($id: ID!) {
    post(id: $id) {
      id
      title
      content
      createdAt
      isImportant
      group { name }
      author { nickname email }
    }
  }
`

const { result, loading } = useQuery(GET_POST, () => ({
  id: route.params.id
}))

const post = computed(() => result.value?.post)

const formatDate = (dateStr) => {
  const d = new Date(dateStr)
  return d.toLocaleString()
}
</script>

<style scoped>
.detail-container { max-width: 800px; padding: 4rem 2rem; }
.detail-card { padding: 4rem; border-radius: 2rem; }
.header { margin-bottom: 3rem; border-bottom: 1px solid var(--border); padding-bottom: 2rem; }
.meta-row { display: flex; gap: 1rem; margin-bottom: 1rem; }
.group { color: var(--primary); font-weight: 700; font-size: 0.8rem; }
.tag { background: var(--accent); color: white; padding: 0.1rem 0.6rem; border-radius: 1rem; font-size: 0.7rem; font-weight: 800; }
.title { font-size: 2.5rem; font-weight: 700; line-height: 1.2; margin-bottom: 2rem; }
.author-info { display: flex; align-items: center; gap: 1rem; }
.avatar { width: 40px; height: 40px; background: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; }
.author-name { font-weight: 600; }
.date { font-size: 0.85rem; color: var(--text-muted); }
.content { font-size: 1.2rem; line-height: 1.8; white-space: pre-wrap; color: #cbd5e1; }
.footer { margin-top: 4rem; display: flex; justify-content: flex-end; }
.btn-back { background: none; border: 1px solid var(--border); color: var(--text-muted); padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; }
</style>
