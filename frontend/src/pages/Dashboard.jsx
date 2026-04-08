import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Brain, Trophy, Flame, Clock, ChevronRight,
  Target, Zap, Star, TrendingUp, Bell
} from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import api from '../services/api'
import { showError } from '../utils/toast'
import { DashboardSkeleton } from '../components/Skeletons'
import { staggerContainer, staggerItem, cardHover } from '../utils/animations'
import { useSampleNotifications } from '../hooks/useSampleNotifications'

const levelNames = ['Beginner', 'Scholar', 'Expert', 'Master', 'Legend']

export default function Dashboard() {
  const { user } = useAuthStore()
  const [stats, setStats] = useState(null)
  const [activity, setActivity] = useState({ recentQuizzes: [], recentBattles: [] })
  const [loading, setLoading] = useState(true)
  const { addQuizCompleted, addAchievement, addBattleInvite, addLevelUp, addWarning, addError } = useSampleNotifications()

  useEffect(() => {
    let isMounted = true

    const fetchData = async () => {
      try {
        const [statsRes, activityRes] = await Promise.all([
          api.get('/users/stats'),
          api.get('/users/activity')
        ])
        if (isMounted) {
          setStats(statsRes.data.stats)
          setActivity(activityRes.data)
        }
      } catch (err) {
        if (isMounted) {
          console.error('Failed to fetch dashboard data', err)
          showError('Failed to load dashboard data')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }
    
    fetchData()

    return () => {
      isMounted = false
    }
  }, [])

  const xpToNextLevel = stats?.xpToNextLevel || 500
  const xpProgress = stats?.xpProgress || 0

  if (loading) {
    return <DashboardSkeleton />
  }

  return (
    <div className="space-y-6">
      {/* App Branding Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-8 bg-gradient-to-r from-accent-blue/15 to-accent-purple/15 border-accent-blue/30"
      >
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold gradient-text">Quiz Arena</h1>
          <p className="text-text-secondary dark:text-dark-text-secondary text-lg">Challenge Your Mind • Master Your Knowledge</p>
        </div>
      </motion.div>

      {/* User Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username}`}
              alt={user?.username}
              className="w-16 h-16 rounded-full border-2 border-accent-blue"
            />
            <div>
              <h1 className="text-2xl font-bold text-white dark:text-white">
                Welcome back, {user?.name?.split(' ')[0]}!
              </h1>
              <p className="text-text-secondary dark:text-dark-text-secondary">
                Level {user?.level || 1} • {levelNames[Math.min((user?.level || 1) - 1, 4)]}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-bg-card dark:bg-dark-bg-card rounded-lg">
              <Flame className="text-accent-yellow" size={20} />
              <span className="font-bold text-black dark:text-white">{stats?.currentStreak || 0}</span>
              <span className="text-text-secondary dark:text-dark-text-secondary text-sm">day streak</span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-text-secondary dark:text-dark-text-secondary">XP Progress</span>
            <span className="text-black dark:text-white font-medium">{user?.xp || 0} / {xpToNextLevel} XP</span>
          </div>
          <div className="h-3 bg-bg-card dark:bg-dark-bg-card rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
            />
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          {...cardHover}
          className="glass-card rounded-xl p-5 cursor-default"
        >
          <Brain className="text-accent-blue mb-3" size={24} />
          <div className="text-2xl font-bold text-black dark:text-white">{stats?.totalQuizzes || 0}</div>
          <div className="text-text-secondary dark:text-dark-text-secondary text-sm">Quizzes Taken</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          {...cardHover}
          className="glass-card rounded-xl p-5 cursor-default"
        >
          <Target className="text-accent-green mb-3" size={24} />
          <div className="text-2xl font-bold text-black dark:text-white">{stats?.averageScore || 0}%</div>
          <div className="text-text-secondary dark:text-dark-text-secondary text-sm">Average Score</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          {...cardHover}
          className="glass-card rounded-xl p-5 cursor-default"
        >
          <TrendingUp className="text-accent-purple mb-3" size={24} />
          <div className="text-2xl font-bold text-black dark:text-white">{stats?.battleWins || 0}</div>
          <div className="text-text-secondary dark:text-dark-text-secondary text-sm">Battle Wins</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          {...cardHover}
          className="glass-card rounded-xl p-5 cursor-default"
        >
          <Zap className="text-accent-yellow mb-3" size={24} />
          <div className="text-2xl font-bold text-black dark:text-white">{stats?.totalXp || 0}</div>
          <div className="text-text-secondary dark:text-dark-text-secondary text-sm">Total XP</div>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Quick Actions</h2>
          </div>
          <div className="space-y-3">
            <Link
              to="/quiz"
              className="flex items-center justify-between p-4 bg-bg-card dark:bg-dark-bg-card rounded-lg hover:bg-bg-cardHover dark:hover:bg-dark-bg-cardHover transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Brain className="text-accent-blue" size={20} />
                <span className="text-black dark:text-white">Start a Quiz</span>
              </div>
              <ChevronRight className="text-text-muted dark:text-dark-text-muted group-hover:text-black dark:group-hover:text-white" size={20} />
            </Link>
            <Link
              to="/battle"
              className="flex items-center justify-between p-4 bg-bg-card dark:bg-dark-bg-card rounded-lg hover:bg-bg-cardHover dark:hover:bg-dark-bg-cardHover transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Trophy className="text-accent-purple" size={20} />
                <span className="text-black dark:text-white">Battle Mode</span>
              </div>
              <ChevronRight className="text-text-muted dark:text-dark-text-muted group-hover:text-black dark:group-hover:text-white" size={20} />
            </Link>
            <Link
              to="/leaderboard"
              className="flex items-center justify-between p-4 bg-bg-card dark:bg-dark-bg-card rounded-lg hover:bg-bg-cardHover dark:hover:bg-dark-bg-cardHover transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Star className="text-accent-yellow" size={20} />
                <span className="text-black dark:text-white">View Leaderboard</span>
              </div>
              <ChevronRight className="text-text-muted dark:text-dark-text-muted group-hover:text-black dark:group-hover:text-white" size={20} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-black dark:text-white">Recent Activity</h2>
          </div>
          {activity.recentQuizzes.length > 0 ? (
            <div className="space-y-3">
              {activity.recentQuizzes.slice(0, 3).map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-bg-card dark:bg-dark-bg-card rounded-lg">
                  <div className="flex items-center gap-3">
                    <Brain className="text-accent-blue" size={18} />
                    <div>
                      <p className="text-black dark:text-white text-sm">{item.category}</p>
                      <p className="text-text-muted dark:text-dark-text-muted text-xs">{item.difficulty}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${item.score >= 70 ? 'text-accent-green' : 'text-accent-red'}`}>
                      {item.score}%
                    </p>
                    <p className="text-text-muted text-xs">
                      {new Date(item.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Clock className="mx-auto text-text-muted dark:text-dark-text-muted mb-2" size={32} />
              <p className="text-text-secondary dark:text-dark-text-secondary">No recent activity</p>
              <Link to="/quiz" className="text-accent-blue text-sm hover:underline">
                Start your first quiz
              </Link>
            </div>
          )}
        </motion.div>
      </div>

      {/* Notification System Test Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-card rounded-xl p-6 border border-accent-blue/30 bg-accent-blue/5"
      >
        <div className="flex items-center gap-3 mb-4">
          <Bell className="text-accent-blue" size={24} />
          <h2 className="text-lg font-bold text-black dark:text-white">Test Notifications</h2>
        </div>
        <p className="text-text-secondary dark:text-dark-text-secondary text-sm mb-4">
          Click the bell icon to see notifications. Test different types below:
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          <button
            onClick={addQuizCompleted}
            className="px-3 py-2 bg-accent-blue/20 text-accent-blue rounded-lg hover:bg-accent-blue/30 transition-colors text-sm font-medium"
          >
            Quiz Complete
          </button>
          <button
            onClick={addAchievement}
            className="px-3 py-2 bg-accent-green/20 text-accent-green rounded-lg hover:bg-accent-green/30 transition-colors text-sm font-medium"
          >
            Achievement
          </button>
          <button
            onClick={addLevelUp}
            className="px-3 py-2 bg-accent-purple/20 text-accent-purple rounded-lg hover:bg-accent-purple/30 transition-colors text-sm font-medium"
          >
            Level Up
          </button>
          <button
            onClick={addBattleInvite}
            className="px-3 py-2 bg-accent-blue/20 text-accent-blue rounded-lg hover:bg-accent-blue/30 transition-colors text-sm font-medium"
          >
            Battle Invite
          </button>
          <button
            onClick={addWarning}
            className="px-3 py-2 bg-accent-yellow/20 text-accent-yellow rounded-lg hover:bg-accent-yellow/30 transition-colors text-sm font-medium"
          >
            Streak Warning
          </button>
          <button
            onClick={addError}
            className="px-3 py-2 bg-accent-red/20 text-accent-red rounded-lg hover:bg-accent-red/30 transition-colors text-sm font-medium"
          >
            Error Alert
          </button>
        </div>
      </motion.div>
    </div>
  )
}
