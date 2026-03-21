import { createSlice } from '@reduxjs/toolkit'

function loadAuth() {
  try {
    const raw = localStorage.getItem('ll_auth')
    return raw ? JSON.parse(raw) : { user: null, isGuest: false, isLoggedIn: false }
  } catch {
    return { user: null, isGuest: false, isLoggedIn: false }
  }
}

const saved = loadAuth()

const initialState = {
  user: saved.user,
  isGuest: saved.isGuest,
  isLoggedIn: saved.isLoggedIn,
  isLoading: false,
  error: null
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess(state, action) {
      state.isLoading = false;
      state.isLoggedIn = true;
      state.isGuest = false;
      state.user = action.payload; // { id, name, email }
      try {
        localStorage.setItem('ll_auth', JSON.stringify({
          user: state.user,
          isGuest: false,
          isLoggedIn: true,
        }))
      } catch {}
    },
    loginFailure(state, action) {
      state.isLoading = false;
      state.error = action.payload;
    },
    loginAsGuest(state) {
      state.isGuest = true
      state.isLoggedIn = true
      state.user = { name: 'Guest', id: 'guest_' + Date.now() }
      try {
        localStorage.setItem('ll_auth', JSON.stringify({
          user: state.user,
          isGuest: true,
          isLoggedIn: true,
        }))
      } catch {}
    },
    logout(state) {
      state.user = null
      state.isGuest = false
      state.isLoggedIn = false
      try {
        localStorage.removeItem('ll_auth')
      } catch {}
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, loginAsGuest, logout } = authSlice.actions
export default authSlice.reducer
