import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  BarChart, Bar
} from 'recharts'
import { 
  TrendingUp, Target, Clock, Award, Calendar,
  ChevronLeft, ChevronRight, Filter
} from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import api from '../services/api'

const badges = [
  { id: 'first_quiz', name: 'First Quiz', icon: '🎯', description: 'Complete your first quiz' },
  { id: 'xp_100', name: 'Rising Star', icon: '⭐', description: 'Earn 100 XP' },
  { id: 'streak_3', name: 'On Fire', icon: '🔥', description: '3 day streak' },
  { id: 'battle_winner', name: 'Battle Ready', icon: '⚔️', description: 'Win your first battle' },
  { id: 'perfect_score', name: 'Perfectionist', icon: '💯', description: 'Get 100% on a quiz' },
]

export default function Progress() {
  const { user } = useAuthStore()
  const [stats, setStats] = useState(null)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    let isMounted = true

    const fetchData = async () => {
      try {
        const [statsRes, historyRes] = await Promise.all([
          api.get('/users/stats'),
          api.get('/quiz/history?limit=50')
        ])
        if (isMounted) {
          setStats(statsRes.data.stats)
          setHistory(historyRes.data.sessions || [])
        }
      } catch (err) {
        if (isMounted) {
          console.error('Failed to fetch progress', err)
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

  const scoreTrendData = history.slice(0, 30).reverse().map((quiz, index) => ({
    day: index + 1,
    score: quiz.score,
    category: quiz.category
  }))

  const categoryAccuracy = [
    { subject: 'Math', A: 75, fullMark: 100 },
    { subject: 'Science', A: 65, fullMark: 100 },
    { subject: 'History', A: 80, fullMark: 100 },
    { subject: 'Geography', A: 70, fullMark: 100 },
    { subject: 'CS', A: 85, fullMark: 100 },
    { subject: 'Literature', A: 60, fullMark: 100 },
  ]

  const categoryCount = history.reduce((acc, quiz) => {
    acc[quiz.category] = (acc[quiz.category] || 0) + 1
    return acc
  }, {})

  const categoryBarData = Object.entries(categoryCount).map(([name, count]) => ({
    name: name.slice(0, 8),
    count
  }))

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-xl p-5"
        >
          <TrendingUp className="text-accent-blue mb-3" size={24} />
          <div className="text-2xl font-bold text-white">{stats?.totalQuizzes || 0}</div>
          <div className="text-text-secondary text-sm">Total Quizzes</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-5"
        >
          <Target className="text-accent-green mb-3" size={24} />
          <div className="text-2xl font-bold text-white">{stats?.averageScore || 0}%</div>
          <div className="text-text-secondary text-sm">Avg Score</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl p-5"
        >
          <Award className="text-accent-yellow mb-3" size={24} />
          <div className="text-2xl font-bold text-white">{stats?.totalXp || 0}</div>
          <div className="text-text-secondary text-sm">Total XP</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-xl p-5"
        >
          <Clock className="text-accent-purple mb-3" size={24} />
          <div className="text-2xl font-bold text-white">{stats?.currentStreak || 0}</div>
          <div className="text-text-secondary text-sm">Day Streak</div>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4">Score Trend (Last 30)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={scoreTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3a" />
              <XAxis dataKey="day" stroke="#606070" />
              <YAxis stroke="#606070" domain={[0, 100]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1a1a24', border: '1px solid #2a2a3a' }}
                labelStyle={{ color: '#fff' }}
              />
              <Line type="monotone" dataKey="score" stroke="#00D4FF" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4">Category Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={categoryAccuracy}>
              <PolarGrid stroke="#2a2a3a" />
              <PolarAngleAxis dataKey="subject" stroke="#606070" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#606070" />
              <Radar name="Accuracy" dataKey="A" stroke="#7C3AED" fill="#7C3AED" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card rounded-xl p-6"
      >
        <h3 className="text-lg font-bold text-white mb-4">Quizzes by Category</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={categoryBarData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3a" />
            <XAxis dataKey="name" stroke="#606070" />
            <YAxis stroke="#606070" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1a1a24', border: '1px solid #2a2a3a' }}
              labelStyle={{ color: '#fff' }}
            />
            <Bar dataKey="count" fill="#10B981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  )

  const renderHistory = () => (
    <div className="space-y-4">
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg-card dark:bg-dark-bg-card">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary dark:text-dark-text-secondary">Date</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary dark:text-dark-text-secondary">Category</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary dark:text-dark-text-secondary">Difficulty</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary dark:text-dark-text-secondary">Score</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary dark:text-dark-text-secondary">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border dark:divide-dark-border">
              {history && history.length > 0 ? (
                history.map((quiz) => {
                  const quizDate = quiz.createdAt || quiz.timestamp || quiz.date || new Date().toISOString()
                  const quizCategory = quiz.category || quiz.categoryName || 'Unknown'
                  const quizDifficulty = quiz.difficulty || 'medium'
                  const quizScore = quiz.score || quiz.marks || 0
                  const quizPassed = quiz.passed !== undefined ? quiz.passed : quizScore >= 70

                  return (
                    <tr key={quiz._id || Math.random()} className="hover:bg-bg-card dark:hover:bg-dark-bg-card/50 transition-colors">
                      <td className="px-4 py-3 text-sm text-black dark:text-white">
                        {quizDate ? new Date(quizDate).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-sm text-black dark:text-white font-medium">
                        {quizCategory}
                      </td>
                      <td className="px-4 py-3 text-sm text-text-secondary dark:text-dark-text-secondary capitalize">
                        {quizDifficulty}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`font-medium ${quizScore >= 70 ? 'text-accent-green' : 'text-accent-red'}`}>
                          {quizScore}%
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          quizPassed 
                            ? 'bg-accent-green/20 text-accent-green' 
                            : 'bg-accent-red/20 text-accent-red'
                        }`}>
                          {quizPassed ? 'Passed' : 'Failed'}
                        </span>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan="5" className="px-4 py-8 text-center text-text-secondary dark:text-dark-text-secondary">
                    No quiz history yet. Complete some quizzes to see your progress!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderBadges = () => (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {badges.map((badge) => {
        const earned = user?.badges?.includes(badge.id)
        return (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`glass-card rounded-xl p-5 ${earned ? '' : 'opacity-50'}`}
          >
            <div className="text-4xl mb-3">{badge.icon}</div>
            <h3 className="text-lg font-bold text-white">{badge.name}</h3>
            <p className="text-text-secondary text-sm">{badge.description}</p>
            {earned && (
              <span className="inline-block mt-2 text-xs text-accent-green">✓ Earned</span>
            )}
          </motion.div>
        )
      })}
    </div>
  )

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 bg-bg-card rounded animate-pulse" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-bg-card rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-black dark:text-white mb-2">Progress</h1>
        <p className="text-text-secondary dark:text-dark-text-secondary">Track your learning journey</p>
      </motion.div>

      <div className="flex gap-2 border-b border-border">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'history', label: 'History' },
          { id: 'badges', label: 'Badges' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-accent-blue border-b-2 border-accent-blue'
                : 'text-text-secondary hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'history' && renderHistory()}
      {activeTab === 'badges' && renderBadges()}
    </div>
  )
}
