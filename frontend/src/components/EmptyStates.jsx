import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Zap, Users, TrendingUp } from 'lucide-react'

export const EmptyState = ({ 
  icon: Icon = BookOpen, 
  title, 
  description,
  actionText,
  actionLink,
  isDark = false 
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`flex flex-col items-center justify-center py-16 px-4 text-center rounded-2xl border-2 border-dashed ${
      isDark 
        ? 'border-dark-border bg-dark-bg-secondary' 
        : 'border-border bg-bg-card'
    }`}
  >
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
      className={`mb-6 p-6 rounded-full ${isDark ? 'bg-dark-bg-card' : 'bg-bg-primary'}`}
    >
      <Icon 
        size={40} 
        className={isDark ? 'text-dark-text-secondary' : 'text-text-secondary'}
      />
    </motion.div>

    <h3 className={`text-2xl font-bold mb-2 ${
      isDark ? 'text-white' : 'text-black'
    }`}>
      {title}
    </h3>

    <p className={`max-w-md mb-6 ${isDark ? 'text-dark-text-secondary' : 'text-text-secondary'}`}>
      {description}
    </p>

    {actionText && actionLink && (
      <Link
        to={actionLink}
        className="inline-flex items-center gap-2 px-6 py-3 bg-accent-blue text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
      >
        {actionText}
        <ArrowRight size={18} />
      </Link>
    )}
  </motion.div>
)

export const NoQuizzesEmpty = () => (
  <EmptyState
    icon={BookOpen}
    title="No Quizzes Yet"
    description="You haven't taken any quizzes yet. Challenge yourself and start learning!"
    actionText="Start Quiz"
    actionLink="/quiz"
  />
)

export const NoBattlesEmpty = () => (
  <EmptyState
    icon={Zap}
    title="No Battles Yet"
    description="You haven't started any battles. Compete with other players and prove your skills!"
    actionText="Find Battle"
    actionLink="/battle"
  />
)

export const NoFriendsEmpty = () => (
  <EmptyState
    icon={Users}
    title="No Friends Yet"
    description="Build your friend list to challenge friends and track their progress!"
    actionText="Find Players"
    actionLink="/leaderboard"
  />
)

export const NoProgressEmpty = () => (
  <EmptyState
    icon={TrendingUp}
    title="No Progress Yet"
    description="Complete quizzes and battles to see your progress and growth over time!"
    actionText="Take a Quiz"
    actionLink="/quiz"
  />
)

export const NoLeaderboardEmpty = () => (
  <EmptyState
    icon={TrendingUp}
    title="Leaderboard Empty"
    description="No one has competed yet. Be the first to climb the ranks!"
    actionText="Start Quiz"
    actionLink="/quiz"
  />
)

export const CustomEmpty = ({ 
  title, 
  description, 
  icon,
  iconColor = 'text-accent-blue'
}) => (
  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
      className="mb-6 p-6 rounded-full bg-bg-card dark:bg-dark-bg-card"
    >
      {icon ? (
        <div className={iconColor}>{icon}</div>
      ) : (
        <BookOpen size={40} className="text-accent-blue" />
      )}
    </motion.div>

    <h3 className="text-2xl font-bold text-black dark:text-white mb-2">
      {title}
    </h3>

    <p className="max-w-md text-text-secondary dark:text-dark-text-secondary">
      {description}
    </p>
  </div>
)
