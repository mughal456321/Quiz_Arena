import { useNotificationStore } from '../store/notificationStore'

export const useSampleNotifications = () => {
  const addNotification = useNotificationStore((state) => state.addNotification)

  const addQuizCompleted = () => {
    addNotification({
      title: '✨ Quiz Completed!',
      message: 'You scored 85% on JavaScript Basics. Great job!',
      type: 'success'
    })
  }

  const addBattleInvite = () => {
    addNotification({
      title: '⚔️ Battle Invitation',
      message: 'John Doe invited you to a battle. Do you accept?',
      type: 'info'
    })
  }

  const addAchievement = () => {
    addNotification({
      title: '🏆 Achievement Unlocked!',
      message: 'You earned the "Quiz Master" badge!',
      type: 'success'
    })
  }

  const addLevelUp = () => {
    addNotification({
      title: '📈 Level Up!',
      message: 'You reached Level 5. Unlock new quizzes!',
      type: 'success'
    })
  }

  const addWarning = () => {
    addNotification({
      title: '⚠️ Low Streak',
      message: 'Your 5-day streak is about to expire. Complete a quiz!',
      type: 'warning'
    })
  }

  const addError = () => {
    addNotification({
      title: '❌ Error',
      message: 'Failed to save progress. Please try again.',
      type: 'error'
    })
  }

  return {
    addQuizCompleted,
    addBattleInvite,
    addAchievement,
    addLevelUp,
    addWarning,
    addError
  }
}
