import { create } from 'zustand'
import api from '../services/api'
import { showSuccess, showError } from '../utils/toast'

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    localStorage.setItem('accessToken', data.accessToken)
    set({ user: data.user, isAuthenticated: true })
    return data
  },

  register: async (userData) => {
    const { data } = await api.post('/auth/register', userData)
    localStorage.setItem('accessToken', data.accessToken)
    set({ user: data.user, isAuthenticated: true })
    return data
  },

  logout: async () => {
    try {
      await api.post('/auth/logout')
    } catch {}
    localStorage.removeItem('accessToken')
    set({ user: null, isAuthenticated: false })
    showSuccess('Logged out successfully!')
  },

  checkAuth: async () => {
    const token = localStorage.getItem('accessToken')
    if (!token) {
      set({ isLoading: false })
      return
    }
    try {
      const { data } = await api.get('/auth/me')
      set({ user: data.user, isAuthenticated: true, isLoading: false })
    } catch {
      try {
        const { data } = await api.post('/auth/refresh')
        localStorage.setItem('accessToken', data.accessToken)
        const { data: userData } = await api.get('/auth/me')
        set({ user: userData.user, isAuthenticated: true, isLoading: false })
      } catch {
        localStorage.removeItem('accessToken')
        set({ user: null, isAuthenticated: false, isLoading: false })
      }
    }
  },

  updateUser: (userData) => {
    set(state => ({ user: { ...state.user, ...userData } }))
  },

  refreshToken: async () => {
    const { data } = await api.post('/auth/refresh')
    localStorage.setItem('accessToken', data.accessToken)
    return data.accessToken
  }
}))
