import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginAsGuest, loginStart, loginSuccess, loginFailure, logout } from '../store/authSlice'
import { loadStreakFromStorage } from '../store/streakSlice'

const features = [
  { icon: '🧩', title: 'Puzzle of the Day', desc: '365 unique challenges that reset each day' },
  { icon: '🔥', title: 'Streak System', desc: 'Keep your streak alive, track your best' },
  { icon: '📊', title: 'Activity Heatmap', desc: 'GitHub-style visualization of your progress' },
  { icon: '🏆', title: 'Global Ranks', desc: 'Compete worldwide on time and accuracy' },
]

export default function LandingPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isLoading, error } = useSelector((s) => s.auth)

  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })

  const isLoggedIn = useSelector(s => s.auth.isLoggedIn)
  const userName = useSelector(s => s.auth.user?.name)

  const handleGuestPlay = () => {
    dispatch(loginAsGuest())
    dispatch(loadStreakFromStorage())
    navigate('/game')
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    dispatch(loginStart())
    
    // Fallback to localhost:5000 if frontend is running on 5173
    // In production, Vite proxies this if configured, but let's use relative so it works via proxy
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register'
    const payload = isLogin 
      ? { email: formData.email, password: formData.password }
      : formData

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Authentication failed')
      
      dispatch(loginSuccess(data.user))
      dispatch(loadStreakFromStorage())
      navigate('/game')
    } catch (err) {
      dispatch(loginFailure(err.message))
    }
  }

  return (
    <div className="min-h-screen bg-navy-900 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-purple/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main content */}
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10 py-12">
        
        {/* Left Column: Hero */}
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple mx-auto md:mx-0 mb-6 flex items-center justify-center text-4xl font-bold text-white shadow-2xl shadow-neon-blue/30"
            animate={{ rotate: [0, 5, 0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          >
            ∞
          </motion.div>

          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-3 leading-tight">
            Logic<span className="text-neon-blue">Looper</span>
          </h1>
          <p className="text-gray-400 text-xl mb-10">
            A new brain puzzle every day. Build your streak. Compete globally.
          </p>

          <div className="grid grid-cols-2 gap-3 hidden md:grid">
            {features.map((f, i) => (
              <motion.div
                key={i}
                className="bg-navy-800/50 border border-navy-700/50 rounded-2xl p-4 text-left hover:border-neon-blue/20 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className="text-2xl mb-2">{f.icon}</div>
                <p className="text-white text-sm font-semibold mb-1">{f.title}</p>
                <p className="text-gray-500 text-xs leading-snug">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Auth Form or Welcome Home */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {isLoading === false && isLoggedIn ? (
            <div className="bg-navy-800/60 backdrop-blur-xl border border-neon-blue/30 p-10 rounded-3xl shadow-2xl shadow-neon-blue/10 text-center">
              <motion.div 
                className="w-20 h-20 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple mx-auto mb-6 flex items-center justify-center text-3xl"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                👋
              </motion.div>
              <h2 className="text-3xl font-bold text-white mb-2">Welcome Back!</h2>
              <p className="text-gray-400 mb-8 text-lg">You are currently signed in as <span className="text-neon-blue font-semibold">{userName}</span>.</p>
              
              <button
                onClick={() => navigate('/game')}
                className="w-full py-4 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold text-xl rounded-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all flex items-center justify-center gap-2 group"
              >
                Play Today's Puzzle
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button
                onClick={() => dispatch(logout())}
                className="mt-6 text-gray-500 hover:text-white text-sm transition-colors"
              >
                Sign out of this account
              </button>
            </div>
          ) : (
            <div className="bg-navy-800/60 backdrop-blur-xl border border-navy-600/50 p-8 rounded-3xl shadow-2xl shadow-black/50">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <button 
                onClick={() => { setIsLogin(!isLogin); dispatch(loginFailure(null)); }}
                className="text-neon-blue text-sm hover:underline"
              >
                {isLogin ? 'Need an account?' : 'Already have one?'}
              </button>
            </div>

            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }} 
                  animate={{ opacity: 1, height: 'auto' }} 
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-500/20 border border-red-500/50 text-red-200 text-sm p-3 rounded-xl mb-4"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">Display Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required={!isLogin}
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-navy-900/50 border border-navy-600 rounded-xl p-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                      placeholder="PuzzleMaster99"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">Email</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-navy-900/50 border border-navy-600 rounded-xl p-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-xs mb-1 uppercase tracking-wider">Password</label>
                <input 
                  type="password" 
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full bg-navy-900/50 border border-navy-600 rounded-xl p-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                  placeholder="••••••••"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 mt-2 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold text-lg rounded-xl hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  isLogin ? 'Sign In' : 'Register'
                )}
              </motion.button>
            </form>

            <div className="mt-6 pt-6 border-t border-navy-700/50 text-center">
              <p className="text-gray-400 text-sm mb-3">Just want to try it out?</p>
              <button
                onClick={handleGuestPlay}
                className="text-white hover:text-neon-blue font-medium transition-colors"
              >
                Play as Guest →
              </button>
            </div>
          </div>
        )}
      </motion.div>

        {/* Mobile features (only visible on small screens) */}
        <div className="grid grid-cols-2 gap-3 md:hidden mt-8 z-10 w-full px-4 text-center">
             {features.map((f, i) => (
              <div key={i} className="mb-2">
                <div className="text-xl">{f.icon}</div>
                <p className="text-gray-300 text-xs mt-1">{f.title}</p>
              </div>
            ))}
        </div>

      </div>
    </div>
  )
}
