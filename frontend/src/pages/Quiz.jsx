import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Clock, ChevronLeft, ChevronRight, Check, X, 
  Flag, ArrowRight, RotateCcw, Home, Share2, Trophy
} from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import api from '../services/api'
import { showSuccess, showError } from '../utils/toast'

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

export default function Quiz() {
  const { category } = useParams()
  const navigate = useNavigate()
  const { updateUser } = useAuthStore()

  const [step, setStep] = useState('setup')
  const [difficulty, setDifficulty] = useState('medium')
  const [questionCount, setQuestionCount] = useState(10)
  const [timePerQuestion, setTimePerQuestion] = useState(30)
  const [sessionId, setSessionId] = useState(null)
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [flagged, setFlagged] = useState([])
  const [timeLeft, setTimeLeft] = useState(30)
  const [showFeedback, setShowFeedback] = useState(false)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const currentQuestion = questions[currentIndex]

  const startQuiz = async () => {
    setLoading(true)
    try {
      const { data } = await api.post('/quiz/start', {
        category,
        difficulty,
        count: questionCount
      })
      setSessionId(data.sessionId)
      setQuestions(data.questions)
      setTimeLeft(timePerQuestion)
      setStep('playing')
      setAnswers(new Array(data.questions.length).fill(null))
      showSuccess(`Quiz started! ${questionCount} questions awaiting...`)
    } catch (err) {
      console.error('Failed to start quiz', err)
      showError('Failed to start quiz. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleAnswer = (answer) => {
    if (showFeedback) return
    
    const newAnswers = [...answers]
    newAnswers[currentIndex] = {
      answer,
      timeSpent: timePerQuestion - timeLeft
    }
    setAnswers(newAnswers)
    setShowFeedback(true)
    
    // Show feedback toast
    if (answer === currentQuestion?.correctAnswer) {
      showSuccess('Correct answer! 🎉')
    } else {
      showError('Incorrect! Try the next one.')
    }
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setTimeLeft(timePerQuestion)
      setShowFeedback(false)
    } else {
      submitQuiz()
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setTimeLeft(timePerQuestion)
      setShowFeedback(false)
    }
  }

  const toggleFlag = () => {
    if (flagged.includes(currentIndex)) {
      setFlagged(flagged.filter(i => i !== currentIndex))
    } else {
      setFlagged([...flagged, currentIndex])
    }
  }

  const submitQuiz = async () => {
    setLoading(true)
    try {
      const { data } = await api.post('/quiz/submit', {
        sessionId,
        answers: answers.map((a, i) => ({
          answer: a?.answer,
          timeSpent: a?.timeSpent || timePerQuestion
        }))
      })
      setResult(data)
      updateUser({ xp: data.totalXp, level: data.level })
      setStep('result')
      showSuccess(`Quiz completed! Score: ${data.score}/${data.totalQuestions}`)
    } catch (err) {
      console.error('Failed to submit quiz', err)
      showError('Failed to submit quiz. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (step !== 'playing') return
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleNext()
          return timePerQuestion
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [step, currentIndex])

  const isCorrect = showFeedback && answers[currentIndex]?.answer === currentQuestion?.correctAnswer

  if (step === 'setup') {
    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-8"
        >
          <Link to="/quiz" className="text-text-secondary dark:text-dark-text-secondary hover:text-black dark:hover:text-white inline-flex items-center gap-1 mb-4">
            <ChevronLeft size={18} /> Back to Categories
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl">{categoryIcons[category]}</span>
            <div>
              <h1 className="text-2xl font-bold text-black dark:text-white">{category}</h1>
              <p className="text-text-secondary dark:text-dark-text-secondary">Quiz Setup</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-black dark:text-white mb-3">Select Difficulty</label>
              <div className="grid grid-cols-3 gap-3">
                {['easy', 'medium', 'hard'].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`py-3 rounded-lg font-medium capitalize transition-all ${
                      difficulty === d
                        ? 'bg-accent-blue text-white'
                        : 'bg-bg-card text-text-secondary dark:text-dark-text-secondary hover:text-black dark:hover:text-white'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-black dark:text-white mb-3">Number of Questions</label>
              <div className="grid grid-cols-3 gap-3">
                {[10, 15, 20].map((count) => (
                  <button
                    key={count}
                    onClick={() => setQuestionCount(count)}
                    className={`py-3 rounded-lg font-medium transition-all ${
                      questionCount === count
                        ? 'bg-accent-blue text-white'
                        : 'bg-bg-card text-text-secondary dark:text-dark-text-secondary hover:text-black dark:hover:text-white'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-black dark:text-white mb-3">Time per Question</label>
              <div className="grid grid-cols-3 gap-3">
                {[15, 30, 60].map((time) => (
                  <button
                    key={time}
                    onClick={() => setTimePerQuestion(time)}
                    className={`py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all ${
                      timePerQuestion === time
                        ? 'bg-accent-blue text-white'
                        : 'bg-bg-card text-text-secondary dark:text-dark-text-secondary hover:text-black dark:hover:text-white'
                    }`}
                  >
                    <Clock size={16} /> {time}s
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={startQuiz}
              disabled={loading}
              className="w-full gradient-button py-4 rounded-lg text-white font-bold text-lg disabled:opacity-50"
            >
              {loading ? 'Starting...' : 'Start Quiz'}
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  if (step === 'playing') {
    const progress = ((currentIndex + 1) / questions.length) * 100

    return (
      <div className="max-w-3xl mx-auto">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <span className="text-text-secondary">
                Question {currentIndex + 1} of {questions.length}
              </span>
              {flagged.includes(currentIndex) && (
                <Flag className="text-accent-yellow fill-accent-yellow" size={18} />
              )}
            </div>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${
              timeLeft <= 5 ? 'bg-accent-red/20 text-accent-red animate-pulse' :
              timeLeft <= 10 ? 'bg-accent-yellow/20 text-accent-yellow' :
              'bg-bg-card text-black dark:text-white'
            }`}>
              <Clock size={16} />
              <span className="font-bold">{timeLeft}s</span>
            </div>
          </div>

          <div className="h-1 bg-bg-card rounded-full mb-6 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-accent-blue to-accent-purple"
            />
          </div>

          <div className="mb-8">
<h2 className="text-xl font-bold text-black dark:text-white mb-6">{currentQuestion?.questionText}</h2>

            <div className="space-y-3">
              {currentQuestion?.options?.map((option, index) => {
                const isSelected = answers[currentIndex]?.answer === option
                const isCorrectAnswer = option === currentQuestion.correctAnswer
                
                let buttonClass = 'bg-bg-card hover:bg-bg-cardHover '
                
                if (showFeedback) {
                  if (isCorrectAnswer) {
                    buttonClass += 'bg-accent-green/20 border-accent-green'
                  } else if (isSelected && !isCorrect) {
                    buttonClass += 'bg-accent-red/20 border-accent-red'
                  }
                } else {
                  buttonClass += isSelected ? 'border-accent-blue' : ''
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    disabled={showFeedback}
                    className={`w-full p-4 rounded-lg text-left font-medium transition-all border-2 ${buttonClass}`}
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-bg-secondary dark:bg-dark-bg-secondary flex items-center justify-center text-sm text-black dark:text-white">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className={showFeedback && isCorrectAnswer ? 'text-accent-green' : 'text-black dark:text-white'}>
                        {option}
                      </span>
                      {showFeedback && isCorrectAnswer && (
                        <Check className="ml-auto text-accent-green" size={20} />
                      )}
                      {showFeedback && isSelected && !isCorrect && (
                        <X className="ml-auto text-accent-red" size={20} />
                      )}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={toggleFlag}
              className={`px-4 py-2 rounded-lg ${
                flagged.includes(currentIndex) 
                  ? 'bg-accent-yellow/20 text-accent-yellow' 
                  : 'bg-bg-card text-text-secondary dark:text-dark-text-secondary hover:text-black dark:hover:text-white'
              }`}
            >
              <Flag size={20} />
            </button>
            
            <button
              onClick={handleNext}
              className="gradient-button px-6 py-2 rounded-lg text-white font-medium flex items-center gap-2"
            >
              {currentIndex === questions.length - 1 ? 'Finish' : 'Next'}
              <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  if (step === 'result' && result) {
    const isPassing = result.score >= 70

    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-2xl p-8 text-center"
        >
          <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
            isPassing ? 'bg-accent-green/20' : 'bg-accent-red/20'
          }`}>
            <Trophy className={isPassing ? 'text-accent-green' : 'text-accent-red'} size={48} />
          </div>
          
            <h2 className="text-3xl font-bold text-black dark:text-white mb-2">
            {isPassing ? 'Great Job!' : 'Keep Practicing!'}
          </h2>
          <p className="text-text-secondary mb-6">
            You scored {result.score}% in {category}
          </p>

          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="bg-bg-card rounded-lg p-4">
              <div className="text-2xl font-bold text-accent-green">{result.correctAnswers}</div>
              <div className="text-text-muted text-sm">Correct</div>
            </div>
            <div className="bg-bg-card rounded-lg p-4">
              <div className="text-2xl font-bold text-accent-red">{result.wrongAnswers}</div>
              <div className="text-text-muted text-sm">Wrong</div>
            </div>
            <div className="bg-bg-card rounded-lg p-4">
              <div className="text-2xl font-bold text-accent-yellow">{result.skippedAnswers}</div>
              <div className="text-text-muted text-sm">Skipped</div>
            </div>
            <div className="bg-bg-card rounded-lg p-4">
              <div className="text-2xl font-bold text-accent-blue">+{result.xpEarned}</div>
              <div className="text-text-muted text-sm">XP Earned</div>
            </div>
          </div>

          <div className="flex gap-4">
            <Link
              to="/quiz"
              className="flex-1 py-3 bg-bg-card dark:bg-dark-bg-card rounded-lg text-black dark:text-white font-medium flex items-center justify-center gap-2 hover:bg-bg-cardHover dark:hover:bg-dark-bg-cardHover"
            >
              <Home size={18} /> New Quiz
            </Link>
            <button
              onClick={() => {
                setStep('setup')
                setCurrentIndex(0)
                setAnswers([])
                setResult(null)
              }}
              className="flex-1 py-3 bg-bg-card dark:bg-dark-bg-card rounded-lg text-black dark:text-white font-medium flex items-center justify-center gap-2 hover:bg-bg-cardHover dark:hover:bg-dark-bg-cardHover"
            >
              <RotateCcw size={18} /> Try Again
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  return null
}
