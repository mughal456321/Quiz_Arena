import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Save, Loader2, Camera } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import api from '../services/api'
import { showSuccess, showError } from '../utils/toast'

const avatars = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=2',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=3',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=4',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=5',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=6',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=7',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=8',
]

export default function Profile() {
  const { user, updateUser } = useAuthStore()
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    bio: '',
    avatar: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        username: user.username || '',
        bio: user.bio || '',
        avatar: user.avatar || avatars[0]
      })
    }
  }, [user])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const { data } = await api.put('/users/profile', formData)
      updateUser(data.user)
      showSuccess('Profile updated successfully!')
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <User className="text-accent-blue" size={24} />
          <h1 className="text-2xl font-bold text-black dark:text-white">Profile Settings</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <img
                src={formData.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.username}`}
                alt={formData.username}
                className="w-24 h-24 rounded-full border-4 border-accent-blue"
              />
              <label className="absolute bottom-0 right-0 p-2 bg-accent-blue rounded-full cursor-pointer">
                <Camera size={16} className="text-black dark:text-white" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0]
                    if (file) {
                      const reader = new FileReader()
                      reader.onloadend = () => {
                        setFormData({ ...formData, avatar: reader.result })
                      }
                      reader.readAsDataURL(file)
                    }
                  }}
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-black dark:text-white mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-bg-card border border-border rounded-lg text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black dark:text-white mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-bg-card border border-border rounded-lg text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black dark:text-white mb-2">Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows={3}
              maxLength={200}
              className="w-full px-4 py-3 bg-bg-card dark:bg-dark-bg-card border border-border dark:border-dark-border rounded-lg text-black dark:text-white resize-none"
              placeholder="Tell us about yourself..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black dark:text-white mb-3">Choose Avatar</label>
            <div className="grid grid-cols-4 gap-3">
              {avatars.map((avatar, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setFormData({ ...formData, avatar })}
                  className={`p-2 rounded-lg border-2 transition-all ${
                    formData.avatar === avatar
                      ? 'border-accent-blue bg-accent-blue/10'
                      : 'border-border hover:border-accent-blue/50'
                  }`}
                >
                  <img src={avatar} alt={`Avatar ${index + 1}`} className="w-full h-auto rounded" />
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full gradient-button py-3 rounded-lg text-white font-bold flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
            Save Changes
          </button>
        </form>
      </motion.div>
    </div>
  )
}
