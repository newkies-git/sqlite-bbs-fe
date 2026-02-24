import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import AuthView from './views/AuthView.vue'
import { useAuthStore } from './stores/auth'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: HomeView },
        { path: '/auth', component: AuthView },
        { path: '/post/:id', component: () => import('./views/PostDetailView.vue') },
        {
            path: '/write',
            component: () => import('./views/PostEditView.vue'),
            beforeEnter: (to, from, next) => {
                const auth = useAuthStore()
                if (auth.canWrite) next()
                else next('/')
            }
        }
    ]
})

export default router
