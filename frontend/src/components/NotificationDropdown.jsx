import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'
import { useNotificationStore } from '../store/notificationStore'

const NotificationDropdown = ({ isOpen, onClose }) => {
  const { notifications, unreadCount, markAllAsRead, deleteNotification } = useNotificationStore()

  const getIconAndColor = (type) => {
    switch (type) {
      case 'success':
        return { icon: CheckCircle, color: 'text-green-500' }
      case 'error':
        return { icon: AlertCircle, color: 'text-red-500' }
      case 'warning':
        return { icon: AlertTriangle, color: 'text-yellow-500' }
      case 'info':
      default:
        return { icon: Info, color: 'text-blue-500' }
    }
  }

  const formatTime = (timestamp) => {
    const now = new Date()
    const diff = now - new Date(timestamp)
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return 'just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return new Date(timestamp).toLocaleDateString()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40"
          />

          {/* Dropdown Container */}
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 right-4 w-96 max-w-[calc(100vw-2rem)] bg-bg-secondary dark:bg-dark-bg-secondary border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-96 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-lg font-semibold text-black dark:text-white">Notifications</h3>
              {unreadCount > 0 && (
                <button
                  onClick={() => markAllAsRead()}
                  className="text-xs text-accent-blue hover:underline"
                >
                  Mark all as read
                </button>
              )}
            </div>

            {/* Notifications List */}
            <div className="overflow-y-auto flex-1">
              {notifications.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-text-muted dark:text-dark-text-muted">No notifications yet</p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {notifications.map((notification) => {
                    const { icon: Icon, color } = getIconAndColor(notification.type)
                    return (
                      <motion.div
                        key={notification.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className={`p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-bg-primary dark:hover:bg-dark-bg-card transition-colors ${
                          !notification.read ? 'bg-blue-50 dark:bg-blue-950/20' : ''
                        }`}
                      >
                        <div className="flex gap-3 items-start">
                          <Icon className={`${color} flex-shrink-0 mt-0.5`} size={20} />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-black dark:text-white text-sm">
                              {notification.title}
                            </p>
                            <p className="text-text-secondary dark:text-dark-text-secondary text-sm mt-1">
                              {notification.message}
                            </p>
                            <p className="text-xs text-text-muted dark:text-dark-text-muted mt-2">
                              {formatTime(notification.timestamp)}
                            </p>
                          </div>
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="text-text-secondary dark:text-dark-text-secondary hover:text-black dark:hover:text-white transition-colors flex-shrink-0"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </motion.div>
                    )
                  })}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="p-3 border-t border-gray-200 dark:border-gray-700 text-center flex-shrink-0">
                <button
                  onClick={() => {
                    useNotificationStore.setState({ notifications: [], unreadCount: 0 })
                    onClose()
                  }}
                  className="text-sm text-accent-blue hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default NotificationDropdown
