import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { loadStreakFromStorage } from './store/streakSlice'
import { useSync } from './hooks/useSync'
import Navbar from './components/Navbar/Navbar'
import LandingPage from './pages/LandingPage'
import GamePage from './pages/GamePage'
import ProfilePage from './pages/ProfilePage'
import LeaderboardPage from './pages/LeaderboardPage'

function ProtectedRoute({ children }) {
  const { isLoggedIn } = useSelector((s) => s.auth)
  return isLoggedIn ? children : <Navigate to="/" replace />
}

function AppContent() {
  const dispatch = useDispatch()
  const { isLoggedIn, isGuest } = useSelector((s) => s.auth)

  // Load streak on boot
  useEffect(() => {
    dispatch(loadStreakFromStorage())
  }, [dispatch])

  // Background sync hook
  useSync(isLoggedIn, isGuest)

  return (
    <>
      {isLoggedIn && <Navbar />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        <Route path="/game" element={
          <ProtectedRoute>
            <GamePage />
          </ProtectedRoute>
        } />
        
        <Route path="/leaderboard" element={
          <ProtectedRoute>
            <LeaderboardPage />
          </ProtectedRoute>
        } />
        
        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
