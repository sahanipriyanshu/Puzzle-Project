import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function LeaderboardPage() {
  const [leaders, setLeaders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5000/api/leaderboard')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setLeaders(data)
        } else {
          setLeaders([])
          console.error('Leaderboard error:', data.error)
        }
        setLoading(false)
      })
      .catch((err) => {
        console.error('Failed to fetch leaderboard:', err)
        setLoading(false)
      })
  }, [])

  const formatAvgTime = (secs) => {
    const m = Math.floor(secs / 60)
    const s = Math.floor(secs % 60)
    return m > 0 ? `${m}m ${s}s` : `${s}s`
  }

  return (
    <div className="min-h-screen bg-navy-900 pt-20 pb-12 px-4 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto z-10 relative">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Global <span className="text-neon-blue">Leaderboard</span>
          </h1>
          <p className="text-gray-400">Ranked by fastest average solve time and accuracy (highest average score).</p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-neon-blue border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <motion.div
            className="bg-navy-800/60 backdrop-blur-xl border border-navy-700/50 rounded-3xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-navy-900/50 border-b border-navy-700/50">
                    <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider pl-8">Rank</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Player</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Avg Time</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Accuracy (Avg Score)</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Solved</th>
                  </tr>
                </thead>
                <tbody>
                  {leaders.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                        No players synced yet. Be the first!
                      </td>
                    </tr>
                  ) : (
                    leaders.map((p, i) => (
                      <motion.tr
                        key={i}
                        className="border-b border-navy-700/30 hover:bg-white/[0.02] transition-colors"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <td className="px-6 py-4 pl-8">
                          <span className={`font-bold ${
                            i === 0 ? 'text-yellow-400 text-lg' :
                            i === 1 ? 'text-gray-300 text-lg' :
                            i === 2 ? 'text-amber-600 text-lg' :
                            'text-gray-500'
                          }`}>
                            #{p.rank}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white text-xs font-bold">
                              {p.isGuest ? 'G' : p.name?.[0]?.toUpperCase() || '?'}
                            </div>
                            <div>
                              <div className="font-semibold text-white">{p.name}</div>
                              {p.isGuest && <div className="text-[10px] text-gray-500 uppercase tracking-wider">Guest</div>}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-mono text-neon-green">
                          {formatAvgTime(p.avgTime)}
                        </td>
                        <td className="px-6 py-4 font-mono text-neon-purple">
                          {p.avgScore} <span className="text-xs text-gray-500 ml-1">pts</span>
                        </td>
                        <td className="px-6 py-4 text-gray-400 font-mono">
                          {p.totalSolved}
                        </td>
                      </motion.tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
