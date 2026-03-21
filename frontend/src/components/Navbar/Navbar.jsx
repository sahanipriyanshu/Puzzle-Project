import { useSelector, useDispatch } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import StreakBadge from '../StreakBadge/StreakBadge'
import { logout } from '../../store/authSlice'

export default function Navbar() {
  const { user, isGuest } = useSelector((s) => s.auth)
  const { syncStatus, isOnline, pendingCount } = useSelector((s) => s.sync)
  const location = useLocation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  const syncIndicator = () => {
    if (!isOnline) return { icon: '📡', label: 'Offline', color: 'text-yellow-400' }
    if (syncStatus === 'syncing') return { icon: '⟳', label: 'Syncing', color: 'text-neon-blue animate-spin' }
    if (syncStatus === 'success') return { icon: '✓', label: 'Synced', color: 'text-neon-green' }
    if (syncStatus === 'error') return { icon: '!', label: 'Sync failed', color: 'text-red-400' }
    if (pendingCount > 0) return { icon: `${pendingCount}`, label: 'Pending sync', color: 'text-yellow-400' }
    return null
  }

  const syncInfo = syncIndicator()

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 bg-navy-900/80 backdrop-blur-xl border-b border-navy-700/50"
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', damping: 20 }}
    >
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <motion.div
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white text-sm font-bold"
            whileHover={{ rotate: 10 }}
          >
            ∞
          </motion.div>
          <span className="font-bold text-white text-lg hidden sm:block">
            Logic<span className="text-neon-blue">Looper</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {[
            { to: '/game', label: 'Play' },
            { to: '/leaderboard', label: 'Leaderboard' },
            { to: '/profile', label: 'Stats' },
          ].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === to
                  ? 'bg-neon-blue/10 text-neon-blue'
                  : 'text-gray-400 hover:text-white hover:bg-navy-700/50'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Sync indicator */}
          {syncInfo && (
            <motion.div
              className={`flex items-center gap-1 text-xs font-mono ${syncInfo.color}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              title={syncInfo.label}
            >
              <span className="text-sm">{syncInfo.icon}</span>
              <span className="hidden sm:block">{syncInfo.label}</span>
            </motion.div>
          )}

          <StreakBadge />

          {/* User avatar & Logout */}
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center text-white text-xs font-bold border border-white/20"
              title={user?.name || 'Guest'}
            >
              {isGuest ? 'G' : user?.name?.[0]?.toUpperCase() || '?'}
            </div>
            
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition-colors"
              title="Sign Out"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
