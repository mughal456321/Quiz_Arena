import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  isDarkMode: localStorage.getItem('theme') === 'dark',

  toggleTheme: () => {
    set((state) => {
      const newIsDarkMode = !state.isDarkMode
      localStorage.setItem('theme', newIsDarkMode ? 'dark' : 'light')
      document.documentElement.classList.toggle('dark', newIsDarkMode)
      document.documentElement.classList.toggle('light', !newIsDarkMode)
      return { isDarkMode: newIsDarkMode }
    })
  },

  initTheme: () => {
    const theme = localStorage.getItem('theme')
    const isDarkMode = theme === 'dark' || (theme === null && window.matchMedia('(prefers-color-scheme: dark)').matches)
    
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.add('light')
      localStorage.setItem('theme', 'light')
    }
    
    set({ isDarkMode })
  }
}))
