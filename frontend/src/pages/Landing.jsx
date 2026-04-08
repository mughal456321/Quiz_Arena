import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Brain, Sword, Trophy, Users, ArrowRight, Star } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'Diverse Quizzes',
    description: '10+ categories with 50+ questions each'
  },
  {
    icon: Sword,
    title: 'Real-time Battles',
    description: 'Challenge friends in live quiz battles'
  },
  {
    icon: Trophy,
    title: 'Leaderboards',
    description: 'Compete globally and climb the ranks'
  },
  {
    icon: Users,
    title: 'Track Progress',
    description: 'Analytics and insights to improve'
  }
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-bg-primary dark:bg-dark-bg-primary">
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8">
          <div className="flex lg:flex-1">
            <Link to="/" className="-m-1.5 p-1.5">
              <span className="text-2xl font-bold gradient-text">Quiz Arena</span>
            </Link>
          </div>
          <div className="flex lg:hidden">
            <button type="button" className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-text-secondary">
              <span className="sr-only">Open main menu</span>
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            <a href="#features" className="text-sm font-semibold leading-6 text-black dark:text-white">Features</a>
            <a href="#categories" className="text-sm font-semibold leading-6 text-black dark:text-white">Categories</a>
          </div>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <Link to="/login" className="text-sm font-semibold leading-6 text-black dark:text-white mr-4">Log in</Link>
            <Link to="/register" className="gradient-button text-sm font-semibold leading-6 text-white px-4 py-2 rounded-lg">
              Get started
            </Link>
          </div>
        </nav>
      </header>

      <div className="relative isolate pt-14">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-accent-blue to-accent-purple opacity-30 sm:left-[calc(50%-30rem)]" />
        </div>

        <div className="py-24 sm:py-32 lg:pb-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Star className="text-accent-yellow fill-accent-yellow" size={20} />
                  <span className="text-sm text-text-secondary dark:text-dark-text-secondary">Challenge Your Mind</span>
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-black dark:text-white sm:text-6xl">
                  Test Your Knowledge in the Ultimate{' '}
                  <span className="gradient-text">Quiz Arena</span>
                </h1>
                <p className="mt-6 text-lg leading-8 text-text-secondary dark:text-dark-text-secondary">
                  Compete in quizzes across 10+ categories, battle friends in real-time, 
                  climb leaderboards, and become the ultimate quiz champion.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <Link
                    to="/register"
                    className="gradient-button rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-lg"
                  >
                    Start Quizzing <ArrowRight className="inline ml-2" size={16} />
                  </Link>
                  <Link
                    to="/login"
                    className="text-sm font-semibold leading-6 text-black dark:text-white flex items-center gap-2"
                  >
                    Log in <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-16 flow-root"
            >
              <div className="rounded-xl bg-bg-card/50 p-2 lg:p-8 border border-border">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="glass-card rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-accent-blue">500+</div>
                    <div className="text-text-secondary text-sm mt-2">Questions</div>
                  </div>
                  <div className="glass-card rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-accent-purple">10+</div>
                    <div className="text-text-secondary text-sm mt-2">Categories</div>
                  </div>
                  <div className="glass-card rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-accent-green">Live</div>
                    <div className="text-text-secondary text-sm mt-2">Battles</div>
                  </div>
                  <div className="glass-card rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-accent-yellow">24/7</div>
                    <div className="text-text-secondary text-sm mt-2">Access</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div id="features" className="py-24 bg-bg-secondary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-black dark:text-white sm:text-4xl">
                Everything You Need
              </h2>
              <p className="mt-4 text-lg text-text-secondary">
                Powerful features to enhance your learning experience
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="glass-card flex flex-col rounded-xl p-6"
                  >
                    <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-black dark:text-white">
                      <feature.icon className="h-5 w-5 flex-none text-accent-blue" aria-hidden="true" />
                      {feature.title}
                    </dt>
                    <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-text-secondary">
                      <p className="flex-auto">{feature.description}</p>
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <footer className="bg-bg-primary dark:bg-dark-bg-primary border-t border-border dark:border-dark-border py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                Made by <span className="font-semibold text-black dark:text-white">Haroon</span> and <span className="font-semibold text-black dark:text-white">Mehar Abdullah</span>
              </p>
              <p className="text-xs leading-5 text-text-muted dark:text-dark-text-muted mt-3">
                &copy; 2024 Quiz Arena. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
