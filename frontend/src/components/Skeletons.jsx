import { motion } from 'framer-motion'

const shimmer = {
  initial: { backgroundPosition: '200% 0' },
  animate: { backgroundPosition: '-200% 0' },
  transition: { duration: 2, repeat: Infinity }
}

export const CardSkeleton = () => (
  <motion.div
    {...shimmer}
    className="bg-gradient-to-r dark:from-dark-bg-card via-dark-bg-cardHover to-dark-bg-card from-bg-card via-bg-cardHover to-bg-card bg-[length:200%_100%] rounded-lg p-6 h-32"
  />
)

export const StatSkeleton = () => (
  <motion.div
    {...shimmer}
    className="bg-gradient-to-r dark:from-dark-bg-card via-dark-bg-cardHover to-dark-bg-card from-bg-card via-bg-cardHover to-bg-card bg-[length:200%_100%] rounded-lg p-4 h-24"
  />
)

export const TextSkeleton = ({ width = 'w-full', height = 'h-4' }) => (
  <motion.div
    {...shimmer}
    className={`bg-gradient-to-r dark:from-dark-bg-card via-dark-bg-cardHover to-dark-bg-card from-bg-card via-bg-cardHover to-bg-card bg-[length:200%_100%] rounded ${width} ${height}`}
  />
)

export const AvatarSkeleton = ({ size = 'w-12 h-12' }) => (
  <motion.div
    {...shimmer}
    className={`bg-gradient-to-r dark:from-dark-bg-card via-dark-bg-cardHover to-dark-bg-card from-bg-card via-bg-cardHover to-bg-card bg-[length:200%_100%] rounded-full ${size}`}
  />
)

export const DashboardSkeleton = () => (
  <div className="space-y-6">
    {/* Header */}
    <div className="space-y-2 mb-8">
      <TextSkeleton height="h-8" width="w-52" />
      <TextSkeleton height="h-4" width="w-72" />
    </div>

    {/* Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <StatSkeleton key={i} />
      ))}
    </div>

    {/* Main Content Cards */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[1, 2].map((i) => (
        <div key={i} className="space-y-4">
          <TextSkeleton height="h-6" width="w-48" />
          <div className="space-y-3">
            {[1, 2, 3].map((j) => (
              <CardSkeleton key={j} />
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
)

export const QuizSkeleton = () => (
  <div className="max-w-3xl mx-auto space-y-6">
    <TextSkeleton height="h-8" width="w-64" />
    <div className="space-y-4">
      {[1, 2, 3, 4].map((i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  </div>
)

export const LeaderboardSkeleton = () => (
  <div className="space-y-4">
    <TextSkeleton height="h-8" width="w-48" />
    <div className="space-y-3">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex items-center gap-4 p-4">
          <AvatarSkeleton size="w-10 h-10" />
          <div className="flex-1 space-y-2">
            <TextSkeleton height="h-4" width="w-32" />
            <TextSkeleton height="h-3" width="w-24" />
          </div>
          <TextSkeleton height="h-4" width="w-12" />
        </div>
      ))}
    </div>
  </div>
)

export const ProfileSkeleton = () => (
  <div className="max-w-2xl mx-auto space-y-6">
    <div className="flex flex-col items-center gap-4 pb-6">
      <AvatarSkeleton size="w-24 h-24" />
      <TextSkeleton height="h-6" width="w-40" />
    </div>
    <div className="space-y-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="space-y-2">
          <TextSkeleton height="h-4" width="w-24" />
          <TextSkeleton height="h-10" width="w-full" />
        </div>
      ))}
    </div>
  </div>
)
