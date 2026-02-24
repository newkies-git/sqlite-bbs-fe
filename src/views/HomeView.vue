<template>
  <div class="container">
    <!-- Hero / Stats / Search can go here -->
    
    <!-- Important Posts Section -->
    <section v-if="importantPosts.length" class="important-section">
      <h2 class="section-title">Pinned Announcements</h2>
      <div class="important-grid">
        <div v-for="post in importantPosts" :key="post.id" class="glass post-card important">
          <div class="post-tag">HOT</div>
          <h3>{{ post.title }}</h3>
          <p class="excerpt">{{ post.content.substring(0, 100) }}...</p>
          <div class="post-footer">
            <span>{{ post.author.nickname || post.author.email }}</span>
            <span>{{ formatDate(post.createdAt) }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Post List Section -->
    <section class="main-section">
      <h2 class="section-title">Latest Discussions</h2>
      <div class="post-list">
        <div v-for="post in posts" :key="post.id" class="post-item glass">
          <div class="post-info">
            <span class="group-tag" v-if="post.group">{{ post.group.name }}</span>
            <h3 class="post-title">{{ post.title }}</h3>
            <div class="post-meta">
              {{ post.author.nickname || post.author.email }} • {{ formatDate(post.createdAt) }}
            </div>
          </div>
          <div class="visibility-tag" :class="'lvl-' + post.visibilityLvl">
            {{ getVisibilityLabel(post.visibilityLvl) }}
          </div>
        </div>
      </div>
      
      <div v-if="loading" class="loading">Loading posts...</div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useQuery } from '@vue/apollo-composable'
import gql from 'graphql-tag'

const GET_HOME_DATA = gql`
  query GetHomeData {
    importantPosts {
      id
      title
      content
      createdAt
      author { nickname email }
    }
    posts(page: 0, size: 20) {
      id
      title
      createdAt
      visibilityLvl
      group { name }
      author { nickname email }
    }
  }
`

const { result, loading, onResult } = useQuery(GET_HOME_DATA, {
  pollInterval: 5000 // Refresh every 5s
})

const importantPosts = ref([])
const posts = ref([])

onResult((res) => {
  if (res.data) {
    importantPosts.value = res.data.importantPosts
    posts.value = res.data.posts
  }
})

const formatDate = (dateStr) => {
  const d = new Date(dateStr)
  return d.toLocaleDateString()
}

const getVisibilityLabel = (lvl) => {
  if (lvl === 0) return 'Public'
  if (lvl === 1) return 'Members'
  return 'Admin Only'
}
</script>

<style scoped>
.section-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.important-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.post-card {
  padding: 1.5rem;
  border-radius: 1rem;
  position: relative;
  transition: transform 0.2s ease;
}
.post-card:hover { transform: translateY(-4px); }

.post-card.important {
  border: 1px solid rgba(99, 102, 241, 0.3);
  box-shadow: 0 10px 30px -10px rgba(99, 102, 241, 0.2);
}

.post-tag {
  display: inline-block;
  background: var(--accent);
  color: white;
  font-size: 0.7rem;
  padding: 0.1rem 0.5rem;
  border-radius: 2rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.post-footer {
  margin-top: 1rem;
  font-size: 0.8rem;
  color: var(--text-muted);
  display: flex;
  justify-content: space-between;
}

.post-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.post-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 2rem;
  border-radius: 1rem;
}

.group-tag {
  font-size: 0.75rem;
  color: var(--primary);
  font-weight: 700;
}

.post-title {
  font-size: 1.1rem;
  margin: 0.25rem 0;
}

.post-meta {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.visibility-tag {
  font-size: 0.75rem;
  padding: 0.25rem 0.75rem;
  border-radius: 0.5rem;
  background: rgba(255,255,255,0.05);
}
.lvl-1 { color: #fbbf24; }
.lvl-2 { color: #f87171; }
</style>
