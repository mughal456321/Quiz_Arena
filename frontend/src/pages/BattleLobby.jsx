import { useState, useEffect } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Users, Clock, Trophy, Loader2, CheckCircle,
  XCircle, Share2, Home
} from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { getSocket, connectSocket } from '../services/socket'

const emojis = ['👍', '😅', '🔥', '🎉', '😎', '🤔']

export default function BattleLobby() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuthStore()

  const { category, difficulty, isHost, opponent, inviteCode } = location.state || {}

  const [status, setStatus] = useState('waiting')
  const [battleData, setBattleData] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(null)
  const [questionNumber, setQuestionNumber] = useState(0)
  const [myScore, setMyScore] = useState(0)
  const [opponentScore, setOpponentScore] = useState(0)
  const [myAnswer, setMyAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [countdown, setCountdown] = useState(3)
  const [winner, setWinner] = useState(null)

  useEffect(() => {
    connectSocket()
    const socket = getSocket()

    socket.emit('join_battle', { battleId: id })

    const handleBattleReady = (data) => {
      console.log('Battle ready:', data)
      setBattleData(data)
      setStatus('ready')
      setCountdown(3)
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            setStatus('playing')
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    const handleBattleStart = (data) => {
      console.log('Battle start:', data)
      setStatus('playing')
      if (data.question) {
        setCurrentQuestion(data.question)
      }
      setQuestionNumber(data.questionNumber || 1)
    }

    const handleAnswerResult = (data) => {
      console.log('Answer result:', data)
      setMyScore(data.player1Score || 0)
      setOpponentScore(data.player2Score || 0)
    }

    const handleNextQuestion = (data) => {
      console.log('Next question:', data)
      if (data.question) {
        setCurrentQuestion(data.question)
      }
      setQuestionNumber(data.questionNumber || questionNumber + 1)
      setMyAnswer(null)
      setShowResult(false)
    }

    const handleBattleEnd = (data) => {
      console.log('Battle end:', data)
      setStatus('completed')
      setWinner(data.winner)
    }

    const handleError = (error) => {
      console.error('Socket error:', error)
      alert(`Battle error: ${error?.message || 'Unknown error'}`)
    }

    socket.on('battle_ready', handleBattleReady)
    socket.on('battle_start', handleBattleStart)
    socket.on('answer_result', handleAnswerResult)
    socket.on('next_question', handleNextQuestion)
    socket.on('battle_end', handleBattleEnd)
    socket.on('error', handleError)

    return () => {
      socket.off('battle_ready', handleBattleReady)
      socket.off('battle_start', handleBattleStart)
      socket.off('answer_result', handleAnswerResult)
      socket.off('next_question', handleNextQuestion)
      socket.off('battle_end', handleBattleEnd)
      socket.off('error', handleError)
    }
  }, [id, user._id])

  const handleAnswer = (answer) => {
    if (myAnswer) return
    setMyAnswer(answer)
    const socket = getSocket()
    socket.emit('battle_answer', {
      battleId: id,
      answer,
      questionIndex: questionNumber - 1,
      timeSpent: 0
    })
  }

  const sendEmoji = (emoji) => {
    const socket = getSocket()
    socket.emit('emoji', { battleId: id, emoji })
  }

  if (status === 'waiting') {
    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-8 text-center"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-accent-purple/20 flex items-center justify-center">
            <Users className="text-accent-purple" size={48} />
          </div>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-2">Waiting for Opponent</h2>
          <p className="text-text-secondary mb-6">
            {isHost ? 'Share the code with your friend' : 'Waiting for host to start...'}
          </p>

          {inviteCode && (
            <div className="bg-bg-card rounded-lg p-4 mb-6">
              <p className="text-text-muted text-sm mb-2">Invite Code</p>
              <p className="text-3xl font-bold text-black dark:text-white tracking-widest">{inviteCode}</p>
            </div>
          )}

          <button
            onClick={() => navigate('/battle')}
            className="text-accent-blue hover:underline"
          >
            Back to Battle Lobby
          </button>
        </motion.div>
      </div>
    )
  }

  if (status === 'ready') {
    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-2xl p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-black dark:text-white mb-4">Get Ready!</h2>
          <div className="text-8xl font-bold text-accent-blue mb-4">{countdown}</div>
          <p className="text-text-secondary">Battle starting soon...</p>
        </motion.div>
      </div>
    )
  }

  if (status === 'playing' && currentQuestion) {
    return (
      <div className="max-w-3xl mx-auto">
        <motion.div
          key={questionNumber}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="bg-accent-blue/20 px-3 py-1 rounded-lg text-accent-blue font-medium">
                Q{questionNumber}
              </div>
              <span className="text-text-secondary">{category}</span>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm text-text-muted">You</p>
                <p className="text-xl font-bold text-accent-green">{myScore}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-text-muted">Opponent</p>
                <p className="text-xl font-bold text-accent-red">{opponentScore}</p>
              </div>
            </div>
          </div>

          <div className="h-1 bg-bg-card rounded-full mb-6 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(questionNumber / 10) * 100}%` }}
              className="h-full bg-gradient-to-r from-accent-blue to-accent-purple"
            />
          </div>

          <h2 className="text-xl font-bold text-black dark:text-white mb-6">{currentQuestion.questionText}</h2>

          <div className="space-y-3 mb-6">
            {currentQuestion.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                disabled={myAnswer !== null}
                className={`w-full p-4 rounded-lg text-left font-medium transition-all border-2 ${
                  myAnswer === option
                    ? 'bg-accent-blue/20 border-accent-blue'
                    : 'bg-bg-card hover:bg-bg-cardHover border-transparent'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-bg-secondary flex items-center justify-center text-sm">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </span>
              </button>
            ))}
          </div>

          <div className="flex gap-2 justify-center">
            {emojis.map((emoji) => (
              <button
                key={emoji}
                onClick={() => sendEmoji(emoji)}
                className="w-10 h-10 rounded-lg bg-bg-card hover:bg-bg-cardHover text-xl"
              >
                {emoji}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    )
  }

  if (status === 'completed') {
    const isWinner = winner?._id === user._id

    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-2xl p-8 text-center"
        >
          <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
            isWinner ? 'bg-accent-green/20' : 'bg-accent-red/20'
          }`}>
            {isWinner ? (
              <Trophy className="text-accent-green" size={48} />
            ) : (
              <XCircle className="text-accent-red" size={48} />
            )}
          </div>

          <h2 className="text-3xl font-bold text-black dark:text-white mb-2">
            {isWinner ? 'Victory!' : winner ? 'Defeat' : 'Draw!'}
          </h2>
          <p className="text-text-secondary mb-6">
            {myScore} - {opponentScore}
          </p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/battle')}
              className="px-6 py-3 bg-bg-card dark:bg-dark-bg-card rounded-lg text-black dark:text-white font-medium flex items-center gap-2 hover:bg-bg-cardHover dark:hover:bg-dark-bg-cardHover"
            >
              <Home size={18} /> Back to Lobby
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  return null
}
