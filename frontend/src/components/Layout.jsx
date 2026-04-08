import { useEffect, useState, useRef } from 'react'
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { 
  Home, Brain, Sword, BarChart3, Trophy, User, 
  LogOut, Menu, Bell, Settings, Sun, Moon
} from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { useThemeStore } from '../store/themeStore'
import { useNotificationStore } from '../store/notificationStore'
import { connectSocket, disconnectSocket, getSocket } from '../services/socket'
import ConfirmDialog from './ConfirmDialog'
import NotificationDropdown from './NotificationDropdown'

const navItems = [
  { path: '/dashboard', icon: Home, label: 'Home' },
  { path: '/quiz', icon: Brain, label: 'Quizzes' },
  { path: '/battle', icon: Sword, label: 'Battle' },
  { path: '/progress', icon: BarChart3, label: 'Progress' },
  { path: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
]

export default function Layout() {
  const { user, logout } = useAuthStore()
  const { isDarkMode, toggleTheme } = useThemeStore()
  const { unreadCount } = useNotificationStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const notificationRef = useRef(null)

  useEffect(() => {
    connectSocket()
    return () => disconnectSocket()
  }, [])

  // Listen for socket notifications
  useEffect(() => {
    const socket = getSocket()
    
    const handleNotification = (data) => {
      console.log('📢 Notification received:', data)
      useNotificationStore.getState().addNotification({
        title: data.title,
        message: data.message,
        type: data.type || 'info'
      })
    }

    const handleBattleInvite = (data) => {
      useNotificationStore.getState().addNotification({
        title: '⚔️ Battle Invitation',
        message: `${data.opponentName || 'Someone'} invited you to a battle!`,
        type: 'info'
      })
    }

    const handleBattleResult = (data) => {
      const isWinner = data.winner === user?._id
      useNotificationStore.getState().addNotification({
        title: isWinner ? '🏆 Victory!' : '⚔️ Battle Result',
        message: isWinner ? `You defeated ${data.opponentName}!` : `You lost to ${data.opponentName}`,
        type: isWinner ? 'success' : 'info'
      })
    }

    const handleAchievement = (data) => {
      useNotificationStore.getState().addNotification({
        title: '🏆 Achievement Unlocked!',
        message: data.message,
        type: 'success'
      })
    }

    const handleQuizCompleted = (data) => {
      useNotificationStore.getState().addNotification({
        title: '✨ Quiz Completed!',
        message: `You scored ${data.score}% on ${data.category}`,
        type: data.score >= 80 ? 'success' : 'info'
      })
    }

    const handleStreakWarning = (data) => {
      useNotificationStore.getState().addNotification({
        title: '⚠️ Streak Warning',
        message: `Your ${data.streakDays}-day streak is about to expire!`,
        type: 'warning'
      })
    }

    socket.on('notification', handleNotification)
    socket.on('battle_invite', handleBattleInvite)
    socket.on('battle_result', handleBattleResult)
    socket.on('achievement', handleAchievement)
    socket.on('quiz_completed', handleQuizCompleted)
    socket.on('streak_warning', handleStreakWarning)

    return () => {
      socket.off('notification', handleNotification)
      socket.off('battle_invite', handleBattleInvite)
      socket.off('battle_result', handleBattleResult)
      socket.off('achievement', handleAchievement)
      socket.off('quiz_completed', handleQuizCompleted)
      socket.off('streak_warning', handleStreakWarning)
    }
  }, [user?._id])

  // Close notification dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false)
      }
    }

    if (showNotifications) {
      document.addEventListener('click', handleClickOutside)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [showNotifications])

  // Close sidebar on route change
  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  // Handle screen resize
  useEffect(() => {
    const handleResize = () => setIsLargeScreen(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleLogout = async () => {
    setIsLoggingOut(true)
    await logout()
    setIsLoggingOut(false)
    setShowLogoutConfirm(false)
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-bg-base flex flex-col overflow-hidden">
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--bg-surface)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-default)',
          },
          success: {
            iconTheme: { primary: 'var(--accent-green)', secondary: 'var(--bg-surface)' },
          },
          error: {
            iconTheme: { primary: 'var(--accent-red)', secondary: 'var(--bg-surface)' },
          },
        }}
      />
      {/* Top Navigation Bar */}
      <header className="h-16 bg-bg-surface border-b border-border-default flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
        {/* Left side - App Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-2xl font-bold gradient-text hidden sm:block hover:opacity-80 transition-opacity cursor-pointer"
          >
            Quiz Arena
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 text-text-secondary hover:text-text-primary"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Right side - User menu */}
        <div className="flex items-center gap-2 sm:gap-4 relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-text-secondary hover:text-text-primary transition-colors rounded-lg hover:bg-bg-elevated"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 min-w-5 h-5 bg-accent-red text-white text-xs rounded-full flex items-center justify-center font-semibold">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </button>

          {/* Theme Toggle */}
          <motion.button
            onClick={toggleTheme}
            className="p-2 text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              initial={false}
              animate={{ rotate: isDarkMode ? 0 : 180 }}
              transition={{ duration: 0.3 }}
            >
              {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
            </motion.div>
          </motion.button>

          {/* Notification Dropdown */}
          <NotificationDropdown isOpen={showNotifications} onClose={() => setShowNotifications(false)} />
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Overlay for Mobile */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-bg-overlay z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <motion.aside
          initial={false}
          animate={{ x: isLargeScreen ? 0 : sidebarOpen ? 0 : -300 }}
          transition={{ duration: 0.3 }}
          className="fixed lg:static inset-y-16 left-0 z-50 w-64 bg-bg-surface border-r border-border-default flex flex-col"
        >
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-border-default hidden lg:block">
              <h2 className="text-lg font-bold gradient-text">Dashboard</h2>
              <p className="text-xs text-text-secondary">Navigation</p>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      isActive
                        ? 'bg-accent-blue-light text-accent-blue'
                        : 'text-text-secondary hover:bg-bg-elevated hover:text-text-primary'
                    }`
                  }
                >
                  <item.icon size={20} />
                  <span className="hidden lg:inline">{item.label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="p-4 border-t border-border-default mt-auto">
              <div className="flex items-center gap-3 mb-4 p-3 bg-bg-elevated rounded-lg">
                <img
                  src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username}`}
                  alt={user?.username}
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate text-text-primary">{user?.username}</p>
                  <p className="text-xs text-text-muted">Level {user?.level || 1}</p>
                </div>
              </div>
              <NavLink
                to="/profile"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-4 py-2 text-text-secondary hover:text-text-primary mb-2 rounded-lg hover:bg-bg-elevated w-full"
              >
                <User size={18} />
                <span>Profile</span>
              </NavLink>
              {user?.role === 'admin' && (
                <NavLink
                  to="/admin"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-4 py-2 text-text-secondary hover:text-text-primary mb-2 rounded-lg hover:bg-bg-elevated w-full"
                >
                  <Settings size={18} />
                  <span>Admin</span>
                </NavLink>
              )}
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="flex items-center gap-3 px-4 py-3 w-full font-semibold rounded-lg transition-colors bg-accent-red text-white hover:bg-red-600"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </motion.aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-bg-base">
            <Outlet />
          </main>
          
          {/* Footer */}
          <footer className="px-4 lg:px-8 py-4 bg-bg-surface border-t border-border-default">
            <div className="text-center text-sm text-text-secondary">
              <p>Made by <span className="font-semibold text-text-primary">Haroon</span> and <span className="font-semibold text-text-primary">Mehar Abdullah</span></p>
            </div>
          </footer>
        </div>
      </div>

      {/* Logout Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showLogoutConfirm}
        title="Logout"
        message="Are you sure you want to logout?"
        icon={LogOut}
        confirmText="Logout"
        cancelText="Stay"
        isDangerous={true}
        isLoading={isLoggingOut}
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </div>
  )
}
