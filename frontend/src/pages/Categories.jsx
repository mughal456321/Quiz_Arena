import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Clock, HelpCircle, Search, X } from 'lucide-react'
import api from '../services/api'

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

const categoryColors = {
  'Mathematics': 'blue',
  'Science': 'green',
  'History': 'yellow',
  'Geography': 'purple',
  'Computer Science': 'cyan',
  'Literature': 'rose',
  'Sports': 'orange',
  'Pop Culture': 'pink',
  'General Knowledge': 'indigo',
  'Languages': 'teal'
}

const colorClasses = {
  blue: 'from-blue-500 to-blue-600',
  green: 'from-green-500 to-green-600',
  yellow: 'from-yellow-500 to-yellow-600',
  purple: 'from-purple-500 to-purple-600',
  cyan: 'from-cyan-500 to-cyan-600',
  rose: 'from-rose-500 to-rose-600',
  orange: 'from-orange-500 to-orange-600',
  pink: 'from-pink-500 to-pink-600',
  indigo: 'from-indigo-500 to-indigo-600',
  teal: 'from-teal-500 to-teal-600'
}

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  useEffect(() => {
    let isMounted = true

    const fetchCategories = async () => {
      try {
        const { data } = await api.get('/questions/categories')
        if (isMounted) {
          setCategories(data.categories || [])
          setError(null)
        }
      } catch (err) {
        if (isMounted) {
          console.error('Failed to fetch categories', err)
          setError(err.message || 'Failed to load categories')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }
    
    fetchCategories()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-black dark:text-white mb-2">Choose a Category</h1>
        <p className="text-text-secondary">Test your knowledge across various subjects</p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary dark:text-dark-text-secondary" size={20} />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-10 py-3 bg-bg-secondary dark:bg-dark-bg-secondary border border-border dark:border-dark-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-blue text-black dark:text-white placeholder-text-secondary dark:placeholder-dark-text-secondary transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-text-secondary dark:text-dark-text-secondary hover:text-black dark:hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>
        {searchTerm && (
          <p className="mt-2 text-sm text-text-secondary dark:text-dark-text-secondary">
            Found {filteredCategories.length} of {categories.length} categories
          </p>
        )}
      </motion.div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass-card rounded-xl p-6 animate-pulse">
              <div className="h-12 w-12 bg-bg-card rounded-lg mb-4" />
              <div className="h-6 bg-bg-card rounded w-1/2 mb-2" />
              <div className="h-4 bg-bg-card rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="glass-card rounded-xl p-6 text-center">
          <p className="text-accent-red mb-2">Failed to load categories</p>
          <p className="text-text-secondary text-sm">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-accent-blue hover:bg-accent-blue/80 text-white rounded-lg"
          >
            Retry
          </button>
        </div>
      ) : categories.length === 0 ? (
        <div className="glass-card rounded-xl p-6 text-center">
          <p className="text-text-secondary">No categories available</p>
        </div>
      ) : filteredCategories.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-xl p-12 text-center"
        >
          <Search size={48} className="mx-auto mb-4 text-text-secondary opacity-50" />
          <p className="text-2xl font-semibold text-black dark:text-white mb-2">No categories found</p>
          <p className="text-text-secondary mb-6">Try searching with different keywords</p>
          <button
            onClick={() => setSearchTerm('')}
            className="px-6 py-2 bg-accent-blue hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            Clear search
          </button>
        </motion.div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCategories.map((category, index) => (
            <Link
              key={category.id || category.name}
              to={`/quiz/${category.id || category.name}`}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-card rounded-xl p-6 hover:scale-[1.02] transition-transform group"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colorClasses[categoryColors[category.id]]} flex items-center justify-center text-2xl mb-4`}>
                  {categoryIcons[category.id]}
                </div>
                
                <h3 className="text-xl font-bold text-black dark:text-white mb-1">{category.name}</h3>
                <p className="text-text-secondary text-sm mb-4">{category.questionCount || 0} questions</p>
                
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-accent-green">
                    <span className="w-2 h-2 rounded-full bg-accent-green" />
                    <span>{category.easyCount || 0} Easy</span>
                  </div>
                  <div className="flex items-center gap-1 text-accent-yellow">
                    <span className="w-2 h-2 rounded-full bg-accent-yellow" />
                    <span>{category.mediumCount || 0} Medium</span>
                  </div>
                  <div className="flex items-center gap-1 text-accent-red">
                    <span className="w-2 h-2 rounded-full bg-accent-red" />
                    <span>{category.hardCount || 0} Hard</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center text-accent-blue text-sm font-medium group-hover:gap-2 transition-all">
                  Start Quiz <ChevronRight size={16} />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
