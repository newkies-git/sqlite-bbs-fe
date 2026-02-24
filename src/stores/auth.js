import { defineStore } from 'pinia'
import apolloClient from './apollo'
import gql from 'graphql-tag'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        token: localStorage.getItem('token') || null,
    }),
    getters: {
        isAuthenticated: (state) => !!state.token,
        userLvl: (state) => state.user?.lvl || 0,
        canWrite: (state) => state.user?.lvl >= 2,
    },
    actions: {
        async fetchMe() {
            if (!this.token) return
            try {
                const { data } = await apolloClient.query({
                    query: gql`
            query {
              me {
                email
                lvl
                nickname
              }
            }
          `,
                    fetchPolicy: 'network-only'
                })
                this.user = data.me
            } catch (e) {
                this.logout()
            }
        },
        login(token) {
            this.token = token
            localStorage.setItem('token', token)
            this.fetchMe()
        },
        logout() {
            this.token = null
            this.user = null
            localStorage.removeItem('token')
        }
    }
})
