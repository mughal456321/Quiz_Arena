import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Medal, TrendingUp, TrendingDown, Crown } from 'lucide-react'
import api from '../services/api'
import { useAuthStore } from '../store/authStore'
import { LeaderboardSkeleton } from '../components/Skeletons'
import { showError } from '../utils/toast'
import { NoLeaderboardEmpty } from '../components/EmptyStates'
import { buttonHover, cardHover } from '../utils/animations'

export default function Leaderboard() {
  const { user } = useAuthStore()
  const [activeTab, setActiveTab] = useState('global')
  const [leaderboard, setLeaderboard] = useState([])
  const [userRank, setUserRank] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchLeaderboard = useCallback(async (tab) => {
    setLoading(true)
    setError(null)
    try {
      let endpoint
      switch (tab) {
        case 'global':
          endpoint = '/leaderboard/global'
          break
        case 'weekly':
          endpoint = '/leaderboard/weekly'
          break
        case 'battle':
          endpoint = '/leaderboard/battle'
          break
        default:
          endpoint = '/leaderboard/global'
      }
      
      const { data } = await api.get(endpoint)
      setLeaderboard(data.leaderboard || [])
      setUserRank(data.userRank || null)
    } catch (err) {
      console.error('Failed to fetch leaderboard', err)
      setError(err.message)
      showError('Failed to load leaderboard')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    if (isMounted) {
      fetchLeaderboard(activeTab)
    }

    return () => {
      isMounted = false
    }
  }, [activeTab, fetchLeaderboard])

  const getRankIcon = (rank) => {
    if (rank === 1) return <Crown className="text-accent-yellow" size={24} />
    if (rank === 2) return <Medal className="text-gray-400" size={20} />
    if (rank === 3) return <Medal className="text-amber-600" size={20} />
    return <span className="text-text-secondary font-bold">{rank}</span>
  }

  const tabs = [
    { id: 'global', label: 'Global XP' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'battle', label: 'Battle ELO' },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-black dark:text-white mb-2">Leaderboard</h1>
        <p className="text-text-secondary">See how you rank against other players</p>
      </motion.div>

      <div className="flex gap-2 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-accent-blue border-b-2 border-accent-blue'
                : 'text-text-secondary dark:text-dark-text-secondary hover:text-black dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <LeaderboardSkeleton />
      ) : error ? (
        <div className="glass-card rounded-xl p-6 text-center">
          <p className="text-accent-red mb-2">Failed to load leaderboard</p>
          <p className="text-text-secondary text-sm">{error}</p>
          <motion.button
            {...buttonHover}
            onClick={() => fetchLeaderboard(activeTab)}
            className="mt-4 px-4 py-2 bg-accent-blue hover:bg-accent-blue/80 text-white rounded-lg"
          >
            Retry
          </motion.button>
        </div>
      ) : leaderboard.length === 0 ? (
        <NoLeaderboardEmpty />
      ) : (
        <>
          <div className="space-y-3">
            {leaderboard.map((entry, index) => (
              <motion.div
                key={entry.userId || index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                {...cardHover}
                className={`glass-card rounded-xl p-4 cursor-default ${
                  entry.isCurrentUser ? 'ring-2 ring-accent-blue' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center">
                    {getRankIcon(entry.rank)}
                  </div>
                  
                  <img
                    src={entry.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${entry.username}`}
                    alt={entry.username}
                    className="w-10 h-10 rounded-full"
                  />
                  
                  <div className="flex-1">
                    <p className="font-bold text-black dark:text-white">
                      {entry.username}
                      {entry.isCurrentUser && (
                        <span className="ml-2 text-xs text-accent-blue">(You)</span>
                      )}
                    </p>
                    <p className="text-text-muted text-sm">Level {entry.level}</p>
                  </div>

                  <div className="text-right">
                    {activeTab === 'battle' ? (
                      <>
                        <p className="text-xl font-bold text-accent-purple">{entry.elo}</p>
                        <p className="text-text-muted text-xs">ELO</p>
                      </>
                    ) : (
                      <>
                        <p className="text-xl font-bold text-accent-blue">{entry.xp.toLocaleString()}</p>
                        <p className="text-text-muted text-xs">XP</p>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {userRank && !leaderboard.find(e => e.isCurrentUser) && (
            <div className="glass-card rounded-xl p-4 ring-2 ring-accent-blue">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center text-text-secondary font-bold">
                  {userRank.rank}
                </div>
                
                <img
                  src={userRank.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userRank.username}`}
                  alt={userRank.username}
                  className="w-10 h-10 rounded-full"
                />
                
                <div className="flex-1">
                  <p className="font-bold text-black dark:text-white">{userRank.username}</p>
                  <p className="text-text-muted text-sm">Level {userRank.level}</p>
                </div>

                <div className="text-right">
                  {activeTab === 'battle' ? (
                    <>
                      <p className="text-xl font-bold text-accent-purple">{userRank.elo}</p>
                      <p className="text-text-muted text-xs">ELO</p>
                    </>
                  ) : (
                    <>
                      <p className="text-xl font-bold text-accent-blue">{userRank.xp.toLocaleString()}</p>
                      <p className="text-text-muted text-xs">XP</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
