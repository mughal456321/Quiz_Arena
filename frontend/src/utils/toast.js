import toast from 'react-hot-toast'

export const showSuccess = (message) => {
  toast.success(message, {
    duration: 3000,
    icon: '✓',
  })
}

export const showError = (message) => {
  toast.error(message, {
    duration: 4000,
    icon: '✕',
  })
}

export const showLoading = (message) => {
  return toast.loading(message, {
    icon: '⏳',
  })
}

export const dismissToast = (toastId) => {
  toast.dismiss(toastId)
}

export const updateToast = (toastId, message, type = 'success') => {
  if (type === 'success') {
    toast.success(message, {
      id: toastId,
      duration: 3000,
    })
  } else if (type === 'error') {
    toast.error(message, {
      id: toastId,
      duration: 4000,
    })
  }
}
