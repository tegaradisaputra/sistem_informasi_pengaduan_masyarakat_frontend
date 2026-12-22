import { defineStore } from 'pinia'
import api, { TOKEN_KEY, setAuthFailureHandler } from '../services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY),
    user: null,
    initialized: false,
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
  },
  actions: {
    async login(credentials) {
      const { data } = await api.post('/auth/login', credentials)
      if (!data.access_token) throw new Error('Respons login tidak berisi access_token')
      this.token = data.access_token
      this.user = data.user
      localStorage.setItem(TOKEN_KEY, data.access_token)
      this.initialized = true
      return data.user
    },
    async loadUser() {
      if (!this.token) {
        this.initialized = true
        return null
      }
      try {
        const { data } = await api.get('/auth/me')
        this.user = data.user
        return this.user
      } catch (error) {
        this.clearSession()
        throw error
      } finally {
        this.initialized = true
      }
    },
    async logout() {
      try {
        if (this.token) await api.post('/auth/logout')
      } finally {
        this.clearSession()
      }
    },
    clearSession() {
      this.token = null
      this.user = null
      localStorage.removeItem(TOKEN_KEY)
    },
  },
})

setAuthFailureHandler(() => {
  localStorage.removeItem(TOKEN_KEY)
  window.dispatchEvent(new Event('auth:expired'))
})
