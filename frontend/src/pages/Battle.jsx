import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Sword, Copy, Users, Globe, Clock, ChevronRight,
  Loader2
} from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import api from '../services/api'
import { getSocket, connectSocket } from '../services/socket'

const categoryIcons = {
  'Mathematics': '🔢',
  'Science': '🔬',
  'History': '📜',
  'Geography': '🌍',
  'Computer Science': '💻',
  'Literature': '📚',
  'Sports': '⚽',
  'Pop Culture': '🎬',
  'General Knowledge': '🧠',
  'Languages': '🗣️'
}

export default function Battle() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [category, setCategory] = useState('General Knowledge')
  const [difficulty, setDifficulty] = useState('medium')
  const [inviteCode, setInviteCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [searching, setSearching] = useState(false)

  const handleCreateBattle = async () => {
    setLoading(true)
    try {
      connectSocket()
      const { data } = await api.post('/battle/create', { category, difficulty })
      navigate(`/battle/${data.battleId}`, { 
        state: { 
          inviteCode: data.inviteCode, 
          category, 
          difficulty, 
          isHost: true 
        } 
      })
    } catch (err) {
      console.error('Failed to create battle', err)
      alert('Failed to create battle. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleJoinBattle = async () => {
    if (!inviteCode.trim()) return
    setLoading(true)
    try {
      connectSocket()
      const { data } = await api.post('/battle/join', { inviteCode: inviteCode.trim() })
      navigate(`/battle/${data.battleId}`, { 
        state: { 
          category: data.category, 
          difficulty: data.difficulty,
          opponent: data.player1,
          isHost: false 
        } 
      })
    } catch (err) {
      console.error('Failed to join battle', err)
      alert('Invalid code or battle not found')
    } finally {
      setLoading(false)
    }
  }

  const handleRandomMatch = async () => {
    setSearching(true)
    try {
      connectSocket()
      const { data } = await api.post('/battle/matchmake', { category, difficulty })
      if (data.battleId) {
        navigate(`/battle/${data.battleId}`, { 
          state: { 
            category, 
            difficulty,
            opponent: data.player2,
            isHost: false 
          } 
        })
      }
    } catch (err) {
      console.error('Matchmaking failed', err)
      alert('Matchmaking failed. Please try again.')
    } finally {
      setSearching(false)
    }
  }

  const copyCode = () => {
    navigator.clipboard.writeText(inviteCode)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-black dark:text-white mb-2">Battle Mode</h1>
        <p className="text-text-secondary">Challenge other players in real-time quiz battles</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-6"
        >
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Sword className="text-accent-purple" size={24} />
            Create Battle
          </h2>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-black dark:text-white mb-2">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-bg-card dark:bg-dark-bg-card border border-border dark:border-dark-border rounded-lg text-black dark:text-white"
              >
                {Object.keys(categoryIcons).map((cat) => (
                  <option key={cat} value={cat}>{categoryIcons[cat]} {cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-black dark:text-white mb-2">Difficulty</label>
              <div className="grid grid-cols-3 gap-2">
                {['easy', 'medium', 'hard'].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`py-2 rounded-lg font-medium capitalize transition-all ${
                      difficulty === d
                        ? 'bg-accent-purple text-white'
                        : 'bg-bg-card dark:bg-dark-bg-card text-text-secondary dark:text-dark-text-secondary hover:text-black dark:hover:text-white'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleCreateBattle}
            disabled={loading}
            className="w-full gradient-button py-3 rounded-lg text-white font-bold flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Sword size={20} />}
            Create Battle
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl p-6"
        >
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Users className="text-accent-blue" size={24} />
            Join Battle
          </h2>

          <div className="mb-6">
            <label className="block text-sm font-medium text-black dark:text-white mb-2">Invite Code</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                placeholder="Enter code"
                className="flex-1 px-4 py-3 bg-bg-card dark:bg-dark-bg-card border border-border dark:border-dark-border rounded-lg text-black dark:text-white placeholder-text-muted dark:placeholder-dark-text-muted uppercase"
              />
              <button
                onClick={handleJoinBattle}
                disabled={loading || !inviteCode.trim()}
                className="px-4 bg-accent-blue rounded-lg text-white font-medium disabled:opacity-50"
              >
                Join
              </button>
            </div>
          </div>

          <div className="text-center text-text-muted text-sm mb-4">OR</div>

          <button
            onClick={handleRandomMatch}
            disabled={searching}
            className="w-full py-3 bg-bg-card dark:bg-dark-bg-card border border-border dark:border-dark-border rounded-lg text-black dark:text-white font-medium flex items-center justify-center gap-2 hover:bg-bg-cardHover dark:hover:bg-dark-bg-cardHover"
          >
            {searching ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <Globe size={20} />
            )}
            {searching ? 'Searching...' : 'Random Match'}
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-xl p-6"
      >
        <h2 className="text-xl font-bold text-black dark:text-white mb-4">Your Battle Stats</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-bg-card rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-accent-blue">{user?.eloRating || 1000}</div>
            <div className="text-text-muted text-sm">ELO Rating</div>
          </div>
          <div className="bg-bg-card rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-accent-green">{user?.battleStats?.wins || 0}</div>
            <div className="text-text-muted text-sm">Wins</div>
          </div>
          <div className="bg-bg-card rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-accent-red">{user?.battleStats?.losses || 0}</div>
            <div className="text-text-muted text-sm">Losses</div>
          </div>
          <div className="bg-bg-card rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-accent-purple">
              {user?.battleStats?.wins + user?.battleStats?.losses > 0
                ? Math.round((user?.battleStats?.wins / (user?.battleStats?.wins + user?.battleStats?.losses)) * 100)
                : 0}%
            </div>
            <div className="text-text-muted text-sm">Win Rate</div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
