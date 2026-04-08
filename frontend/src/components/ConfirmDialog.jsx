import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Check, X } from 'lucide-react'

export default function ConfirmDialog({ 
  isOpen, 
  title, 
  message, 
  icon = AlertTriangle,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDangerous = false,
  onConfirm,
  onCancel,
  isLoading = false
}) {
  const IconComponent = icon

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onCancel}
          />

          {/* Dialog */}
          <motion.div
            key="dialog"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-bg-secondary dark:bg-dark-bg-secondary rounded-2xl shadow-2xl max-w-sm w-full border border-border dark:border-dark-border">
              {/* Header */}
              <div className="p-6 border-b border-border dark:border-dark-border">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${
                    isDangerous 
                      ? 'bg-accent-red/20' 
                      : 'bg-accent-blue/20'
                  }`}>
                    <IconComponent
                      size={24}
                      className={isDangerous ? 'text-accent-red' : 'text-accent-blue'}
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-black dark:text-white">
                      {title}
                    </h2>
                    <p className="text-text-secondary dark:text-dark-text-secondary mt-1 text-sm">
                      {message}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 flex gap-3 justify-end">
                <button
                  onClick={onCancel}
                  disabled={isLoading}
                  className="px-4 py-2 rounded-lg font-medium transition-colors
                    text-text-secondary dark:text-dark-text-secondary
                    hover:bg-bg-card dark:hover:bg-dark-bg-card
                    disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {cancelText}
                </button>
                <motion.button
                  onClick={onConfirm}
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`px-4 py-2 rounded-lg font-medium transition-all text-white flex items-center gap-2
                    disabled:opacity-50 disabled:cursor-not-allowed
                    ${isDangerous 
                      ? 'bg-accent-red hover:bg-red-600' 
                      : 'bg-accent-blue hover:bg-blue-600'
                    }`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Loading...
                    </>
                  ) : (
                    <>
                      <Check size={18} />
                      {confirmText}
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
