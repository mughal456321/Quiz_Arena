import { create } from 'zustand'

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,

  addNotification: (notification) => {
    set((state) => {
      const newNotification = {
        id: Date.now(),
        timestamp: new Date(),
        read: false,
        ...notification
      }
      return {
        notifications: [newNotification, ...state.notifications].slice(0, 20), // Keep last 20
        unreadCount: state.unreadCount + 1
      }
    })
  },

  markAsRead: (notificationId) => {
    set((state) => {
      const updated = state.notifications.map(n =>
        n.id === notificationId ? { ...n, read: true } : n
      )
      const unreadCount = updated.filter(n => !n.read).length
      return { notifications: updated, unreadCount }
    })
  },

  markAllAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map(n => ({ ...n, read: true })),
      unreadCount: 0
    }))
  },

  clearNotifications: () => {
    set({ notifications: [], unreadCount: 0 })
  },

  deleteNotification: (notificationId) => {
    set((state) => {
      const updated = state.notifications.filter(n => n.id !== notificationId)
      const unreadCount = updated.filter(n => !n.read).length
      return { notifications: updated, unreadCount }
    })
  }
}))
