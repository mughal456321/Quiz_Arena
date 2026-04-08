// Reusable animation variants for consistent motion across the app

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
}

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } }
}

export const slideInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.2 } }
}

export const slideInRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, x: 20, transition: { duration: 0.2 } }
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
}

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

export const staggerItem = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3 } }
}

export const cardHover = {
  whileHover: { 
    y: -4, 
    boxShadow: '0 20px 25px -5px rgba(0, 212, 255, 0.1)',
    transition: { duration: 0.2 }
  },
  whileTap: { scale: 0.98 }
}

export const buttonHover = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 }
}

export const pulseGlow = {
  animate: {
    boxShadow: [
      '0 0 0 0 rgba(0, 212, 255, 0.7)',
      '0 0 0 10px rgba(0, 212, 255, 0)'
    ],
    transition: {
      duration: 2,
      repeat: Infinity
    }
  }
}

export const float = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

export const shimmer = {
  initial: { backgroundPosition: '200% 0' },
  animate: { backgroundPosition: '-200% 0' },
  transition: { duration: 2, repeat: Infinity }
}

export const countAnimation = (from, to) => ({
  from: from,
  to: to,
  transition: { duration: 2, ease: 'easeOut' }
})

// Hover effect for interactive elements
export const interactiveHover = {
  whileHover: { 
    scale: 1.05,
    transition: { duration: 0.2, type: 'spring', stiffness: 300 }
  },
  whileTap: { scale: 0.95 }
}

// Smooth page slide transition
export const pageSlide = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, x: -50, transition: { duration: 0.3 } }
}

// Bounce animation for notifications
export const bounce = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 0.6,
      ease: 'easeInOut'
    }
  }
}
