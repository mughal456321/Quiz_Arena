import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, Brain, Plus, Edit, Trash2, Search, 
  BarChart3, Loader2, X
} from 'lucide-react'
import api from '../services/api'

const categories = [
  'Mathematics', 'Science', 'History', 'Geography', 'Computer Science',
  'Literature', 'Sports', 'Pop Culture', 'General Knowledge', 'Languages'
]

export default function Admin() {
  const [activeTab, setActiveTab] = useState('stats')
  const [stats, setStats] = useState(null)
  const [questions, setQuestions] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [questionForm, setQuestionForm] = useState({
    category: 'General Knowledge',
    difficulty: 'easy',
    topic: '',
    questionText: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    explanation: ''
  })
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchData()
  }, [activeTab])

  const fetchData = async () => {
    setLoading(true)
    try {
      if (activeTab === 'stats') {
        const { data } = await api.get('/admin/stats')
        setStats(data.stats)
      } else if (activeTab === 'questions') {
        const { data } = await api.get('/admin/questions?limit=50')
        setQuestions(data.questions)
      } else if (activeTab === 'users') {
        const { data } = await api.get('/admin/users?limit=50')
        setUsers(data.users)
      }
    } catch (err) {
      console.error('Failed to fetch admin data', err)
    } finally {
      setLoading(false)
    }
  }

  const handleQuestionSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/admin/questions', questionForm)
      setShowForm(false)
      setQuestionForm({
        category: 'General Knowledge',
        difficulty: 'easy',
        topic: '',
        questionText: '',
        options: ['', '', '', ''],
        correctAnswer: '',
        explanation: ''
      })
      fetchData()
    } catch (err) {
      console.error('Failed to create question', err)
    }
  }

  const handleDeleteQuestion = async (id) => {
    if (!confirm('Are you sure you want to delete this question?')) return
    try {
      await api.delete(`/admin/questions/${id}`)
      setQuestions(questions.filter(q => q._id !== id))
    } catch (err) {
      console.error('Failed to delete question', err)
    }
  }

  const tabs = [
    { id: 'stats', label: 'Stats', icon: BarChart3 },
    { id: 'questions', label: 'Questions', icon: Brain },
    { id: 'users', label: 'Users', icon: Users },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-black dark:text-white mb-2">Admin Panel</h1>
        <p className="text-text-secondary dark:text-dark-text-secondary">Manage the quiz arena</p>
      </motion.div>

      <div className="flex gap-2 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 font-medium flex items-center gap-2 transition-colors ${
              activeTab === tab.id
                ? 'text-accent-blue border-b-2 border-accent-blue'
                : 'text-text-secondary dark:text-dark-text-secondary hover:text-black dark:hover:text-white'
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin text-accent-blue" size={32} />
        </div>
      ) : (
        <>
          {activeTab === 'stats' && stats && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-card rounded-xl p-6">
                <div className="text-3xl font-bold text-black dark:text-white">{stats.totalUsers}</div>
                <div className="text-text-secondary">Total Users</div>
              </div>
              <div className="glass-card rounded-xl p-6">
                <div className="text-3xl font-bold text-black dark:text-white">{stats.totalQuestions}</div>
                <div className="text-text-secondary">Total Questions</div>
              </div>
              <div className="glass-card rounded-xl p-6">
                <div className="text-3xl font-bold text-accent-blue">{stats.todayQuizzes}</div>
                <div className="text-text-secondary">Quizzes Today</div>
              </div>
              <div className="glass-card rounded-xl p-6">
                <div className="text-3xl font-bold text-accent-purple">{stats.todayBattles}</div>
                <div className="text-text-secondary">Battles Today</div>
              </div>
            </div>
          )}

          {activeTab === 'questions' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-black dark:text-white">Questions ({questions.length})</h2>
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="gradient-button px-4 py-2 rounded-lg text-white font-medium flex items-center gap-2"
                >
                  <Plus size={18} /> Add Question
                </button>
              </div>

              {showForm && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card rounded-xl p-6"
                >
                  <form onSubmit={handleQuestionSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-black dark:text-white mb-2">Category</label>
                        <select
                          value={questionForm.category}
                          onChange={(e) => setQuestionForm({ ...questionForm, category: e.target.value })}
                          className="w-full px-4 py-2 bg-bg-card dark:bg-dark-bg-card border border-border dark:border-dark-border rounded-lg text-black dark:text-white"
                        >
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-black dark:text-white mb-2">Difficulty</label>
                        <select
                          value={questionForm.difficulty}
                          onChange={(e) => setQuestionForm({ ...questionForm, difficulty: e.target.value })}
                          className="w-full px-4 py-2 bg-bg-card dark:bg-dark-bg-card border border-border dark:border-dark-border rounded-lg text-black dark:text-white"
                        >
                          <option value="easy">Easy</option>
                          <option value="medium">Medium</option>
                          <option value="hard">Hard</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black dark:text-white mb-2">Topic</label>
                      <input
                        type="text"
                        value={questionForm.topic}
                        onChange={(e) => setQuestionForm({ ...questionForm, topic: e.target.value })}
                        className="w-full px-4 py-2 bg-bg-card dark:bg-dark-bg-card border border-border dark:border-dark-border rounded-lg text-black dark:text-white"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black dark:text-white mb-2">Question</label>
                      <textarea
                        value={questionForm.questionText}
                        onChange={(e) => setQuestionForm({ ...questionForm, questionText: e.target.value })}
                        rows={2}
                        className="w-full px-4 py-2 bg-bg-card dark:bg-dark-bg-card border border-border dark:border-dark-border rounded-lg text-black dark:text-white"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black dark:text-white mb-2">Options</label>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {questionForm.options.map((opt, i) => (
                          <input
                            key={i}
                            type="text"
                            value={opt}
                            onChange={(e) => {
                              const newOptions = [...questionForm.options]
                              newOptions[i] = e.target.value
                              setQuestionForm({ ...questionForm, options: newOptions })
                            }}
                            placeholder={`Option ${i + 1}`}
                            className="px-4 py-2 bg-bg-card dark:bg-dark-bg-card border border-border dark:border-dark-border rounded-lg text-black dark:text-white"
                            required
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black dark:text-white mb-2">Correct Answer</label>
                      <input
                        type="text"
                        value={questionForm.correctAnswer}
                        onChange={(e) => setQuestionForm({ ...questionForm, correctAnswer: e.target.value })}
                        className="w-full px-4 py-2 bg-bg-card dark:bg-dark-bg-card border border-border dark:border-dark-border rounded-lg text-black dark:text-white"
                        required
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="gradient-button px-4 py-2 rounded-lg text-white font-medium"
                      >
                        Add Question
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="px-4 py-2 bg-bg-card dark:bg-dark-bg-card rounded-lg text-black dark:text-white font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              <div className="space-y-3">
                {questions.map((q) => (
                  <div key={q._id} className="glass-card rounded-xl p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs px-2 py-1 bg-accent-blue/20 text-accent-blue rounded">
                            {q.category}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            q.difficulty === 'easy' ? 'bg-accent-green/20 text-accent-green' :
                            q.difficulty === 'medium' ? 'bg-accent-yellow/20 text-accent-yellow' :
                            'bg-accent-red/20 text-accent-red'
                          }`}>
                            {q.difficulty}
                          </span>
                        </div>
                        <p className="text-black dark:text-white font-medium">{q.questionText}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteQuestion(q._id)}
                        className="p-2 text-accent-red hover:bg-accent-red/10 rounded-lg"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-3">
              {users.map((u) => (
                <div key={u._id} className="glass-card rounded-xl p-4 flex items-center gap-4">
                  <img
                    src={u.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.username}`}
                    alt={u.username}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-1">
                    <p className="font-bold text-black dark:text-white">{u.name}</p>
                    <p className="text-text-muted text-sm">@{u.username}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-black dark:text-white font-medium">{u.xp} XP</p>
                    <p className="text-text-muted text-sm capitalize">{u.role}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
