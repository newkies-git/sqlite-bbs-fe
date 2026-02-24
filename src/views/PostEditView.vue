<template>
  <div class="container edit-container">
    <div class="glass edit-card">
      <h2 class="title">Create New Discussion</h2>
      <form @submit.prevent="savePost">
        <div class="field">
          <label>Title</label>
          <input v-model="post.title" type="text" placeholder="Title of your post" required />
        </div>
        
        <div class="field">
          <label>Group</label>
          <select v-model="post.groupId">
            <option :value="null">No Group</option>
            <option v-for="g in groups" :key="g.id" :value="g.id">{{ g.name }}</option>
          </select>
        </div>

        <div class="field">
          <label>Visibility</label>
          <div class="radio-group">
            <label><input type="radio" v-model="post.visibilityLvl" :value="0"> Public</label>
            <label><input type="radio" v-model="post.visibilityLvl" :value="1"> Members Only</label>
            <label v-if="auth.userLvl >= 9"><input type="radio" v-model="post.visibilityLvl" :value="2"> Admins Only</label>
          </div>
        </div>

        <div class="field check" v-if="auth.userLvl >= 9">
          <label><input type="checkbox" v-model="post.isImportant"> Mark as Important</label>
        </div>

        <div class="field">
          <label>Content</label>
          <textarea v-model="post.content" rows="10" placeholder="What's on your mind?" required></textarea>
        </div>

        <div class="actions">
          <button type="button" @click="router.back()" class="btn btn-cancel">Cancel</button>
          <button type="submit" class="btn btn-save" :disabled="loading">Publish Post</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useMutation, useQuery } from '@vue/apollo-composable'
import gql from 'graphql-tag'

const router = useRouter()
const auth = useAuthStore()
const loading = ref(false)
const groups = ref([])

const post = reactive({
  title: '',
  content: '',
  groupId: null,
  visibilityLvl: 0,
  isImportant: false
})

const GET_GROUPS = gql`query { groups { id name } }`
const { onResult } = useQuery(GET_GROUPS)
onResult(res => { if(res.data) groups.value = res.data.groups })

const CREATE_POST = gql`
  mutation CreatePost($input: PostInput!) {
    createPost(input: $input) { id }
  }
`
const { mutate: createPostMutate } = useMutation(CREATE_POST)

const savePost = async () => {
  loading.value = true
  try {
    const input = { ...post }
    await createPostMutate({ input })
    router.push('/')
  } catch (e) {
    alert(e.message)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.edit-container { max-width: 800px; padding: 4rem 2rem; }
.edit-card { padding: 3rem; border-radius: 1.5rem; }
.title { font-size: 1.8rem; margin-bottom: 2rem; font-weight: 700; }
.field { margin-bottom: 1.5rem; }
.field label { display: block; margin-bottom: 0.5rem; color: var(--text-muted); font-size: 0.9rem; font-weight: 600; }
.field input[type="text"], .field textarea, .field select {
  width: 100%; padding: 0.75rem; background: rgba(255,255,255,0.05);
  border: 1px solid var(--border); border-radius: 0.5rem; color: white; outline: none;
}
.radio-group { display: flex; gap: 1.5rem; }
.radio-group label { display: flex; align-items: center; gap: 0.5rem; font-weight: 400; cursor: pointer; }
.actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 2rem; }
.btn { padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 700; }
.btn-save { background-color: var(--primary); color: white; }
.btn-cancel { background: none; border: 1px solid var(--border); color: var(--text-muted); }
</style>
